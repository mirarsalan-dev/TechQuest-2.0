import { db } from "./firebase";
import { 
  collection, 
  doc, 
  setDoc, 
  updateDoc, 
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  onSnapshot
} from "firebase/firestore";

export const generateSessionId = () => `session-${Math.random().toString(36).substr(2, 6)}`;

// Sessions
export const createSession = async (sessionId: string) => {
  const sessionRef = doc(db, "sessions", sessionId);
  await setDoc(sessionRef, {
    status: "active",
    createdAt: serverTimestamp(),
    gameConfigs: {
      game1Image: "",
      game2Phrase: "A cyberpunk city at dawn",
      game3Logic: "Find the hidden file"
    }
  });
};

export const endSession = async (sessionId: string) => {
  const sessionRef = doc(db, "sessions", sessionId);
  await updateDoc(sessionRef, {
    status: "ended",
    endedAt: serverTimestamp()
  });
};

export const updateGameConfig = async (sessionId: string, gameId: number, data: any) => {
  const sessionRef = doc(db, "sessions", sessionId);
  const sessionSnap = await getDoc(sessionRef);
  
  if (sessionSnap.exists()) {
    const currentConfig = sessionSnap.data().gameConfigs || {};
    await updateDoc(sessionRef, {
      gameConfigs: {
        ...currentConfig,
        ...data
      }
    });
  }
};

// Submissions (Admin)
export const subscribeToSubmissions = (sessionId: string, callback: (submissions: any[]) => void) => {
  const q = query(
    collection(db, "submissions"),
    where("session_id", "==", sessionId),
    orderBy("submission_timestamp", "desc")
  );
  
  return onSnapshot(q, (snapshot) => {
    const subs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(subs);
  });
};

export const updateSubmissionScore = async (submissionId: string, scoreBreakdown: any, totalScore: number) => {
  const subRef = doc(db, "submissions", submissionId);
  await updateDoc(subRef, {
    score_breakdown: scoreBreakdown,
    total_game_score: totalScore,
    evaluated: true
  });
};

// Leaderboard
export const generateLeaderboard = async (sessionId: string) => {
  // Aggregate all submissions for this session
  const subsSnap = await getDocs(query(collection(db, "submissions"), where("session_id", "==", sessionId)));
  const submissions = subsSnap.docs.map(doc => doc.data());

  const teamsMap: Record<string, { name: string, totalScore: number, earliestTimestamp: number }> = {};

  submissions.forEach(sub => {
    const teamName = sub.team_name;
    const score = sub.total_game_score || 0;
    const timestamp = sub.submission_timestamp;

    if (!teamsMap[teamName]) {
      teamsMap[teamName] = { name: teamName, totalScore: 0, earliestTimestamp: timestamp };
    }
    teamsMap[teamName].totalScore += score;
    if (timestamp < teamsMap[teamName].earliestTimestamp) {
      teamsMap[teamName].earliestTimestamp = timestamp;
    }
  });

  const teamsArray = Object.values(teamsMap).sort((a, b) => {
    if (b.totalScore !== a.totalScore) {
      return b.totalScore - a.totalScore; // Descending score
    }
    return a.earliestTimestamp - b.earliestTimestamp; // Ascending time (tie-breaker)
  });

  // Save the final leaderboard to the teams collection
  for (const team of teamsArray) {
    const teamId = `${team.name}_${sessionId}`;
    await setDoc(doc(db, "teams", teamId), {
      team_name: team.name,
      session_id: sessionId,
      total_score: team.totalScore,
      earliest_submission: team.earliestTimestamp
    }, { merge: true });
  }

  return teamsArray;
};

export const subscribeToLeaderboard = (sessionId: string, callback: (teams: any[]) => void) => {
  const q = query(
    collection(db, "teams"),
    where("session_id", "==", sessionId),
    orderBy("total_score", "desc")
  );
  
  return onSnapshot(q, (snapshot) => {
    let teams = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    // Client-side tie-breaker sort again just in case Firebase ordered by score but timestamps are equal
    teams = teams.sort((a: any, b: any) => {
      if (b.total_score !== a.total_score) return b.total_score - a.total_score;
      return a.earliest_submission - b.earliest_submission;
    });
    callback(teams);
  });
};

// Player Submissions
import { addDoc } from "firebase/firestore";

export const submitPlayerResult = async (
  teamName: string, 
  sessionId: string, 
  gameId: string, 
  submissionData: string,
  speedBonus: number
) => {
  let scoreBreakdown: any = { speed_bonus: speedBonus };
  let totalScore = speedBonus;

  // Auto-evaluation logic
  if (gameId === "1") {
    // Visual Accuracy (max 50), Functionality (max 30)
    const visual = Math.min(50, Math.max(20, Math.floor(submissionData.length / 5) + 20)); 
    const func = Math.min(30, Math.max(10, Math.floor(submissionData.length / 10) + 10));
    scoreBreakdown.visual_accuracy = visual;
    scoreBreakdown.functionality = func;
    totalScore += visual + func;
  } else if (gameId === "2") {
    // Creativity (max 40), Similarity (max 40), Execution (max 20)
    const words = submissionData.split(" ").length;
    const creativity = Math.min(40, Math.max(15, words * 2));
    const similarity = Math.min(40, Math.max(15, words * 1.5));
    const execution = Math.min(20, Math.max(10, words));
    scoreBreakdown.creativity = Math.round(creativity);
    scoreBreakdown.similarity = Math.round(similarity);
    scoreBreakdown.execution = Math.round(execution);
    totalScore += Math.round(creativity) + Math.round(similarity) + Math.round(execution);
  } else if (gameId === "3") {
    // Correct Output (max 60), Code Efficiency (max 20)
    const hasSecret = submissionData.includes("TECHQUEST2026");
    const correct = hasSecret ? 60 : 10;
    const lines = submissionData.split("\n").length;
    const efficiency = hasSecret ? Math.max(5, 20 - Math.max(0, lines - 5)) : 5;
    
    scoreBreakdown.correct_output = correct;
    scoreBreakdown.efficiency = efficiency;
    totalScore += correct + efficiency;
  }

  const payload = {
    team_name: teamName,
    session_id: sessionId,
    game_id: gameId,
    submission_data: submissionData,
    score_breakdown: scoreBreakdown,
    total_game_score: totalScore,
    submission_timestamp: Date.now(), // Unix ms
    evaluated: true // Automatically marked as evaluated!
  };
  
  await addDoc(collection(db, "submissions"), payload);

  // Auto-update the leaderboard right after submission
  await generateLeaderboard(sessionId);
};
