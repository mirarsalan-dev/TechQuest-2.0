"use client";

import { useState, useEffect, Suspense, use } from "react";
import { useSearchParams } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import EntryGate from "@/app/components/player/EntryGate";
import Game1SpeedRun from "@/app/components/player/Game1SpeedRun";
import Game2Cinematic from "@/app/components/player/Game2Cinematic";
import Game3AntigravityRace from "@/app/components/player/Game3AntigravityRace";
import { CheckCircle2 } from "lucide-react";

function PlayerGameLogic({ gameId }: { gameId: string }) {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session");
  
  const [teamName, setTeamName] = useState<string | null>(null);
  const [config, setConfig] = useState<any>(null);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sessionId) {
      setLoading(false);
      return;
    }
    
    const fetchSession = async () => {
      const snap = await getDoc(doc(db, "sessions", sessionId));
      if (snap.exists()) {
        setConfig(snap.data().gameConfigs || {});
      }
      setLoading(false);
    };
    fetchSession();
  }, [sessionId]);

  if (loading) {
    return <div className="flex-1 flex items-center justify-center text-neutral-500">Loading...</div>;
  }

  if (!sessionId || !config) {
    return <div className="flex-1 flex items-center justify-center text-red-500 text-center p-6">Invalid or missing session. Please scan a valid QR code.</div>;
  }

  if (completed) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-6 text-center">
        <CheckCircle2 className="w-20 h-20 text-emerald-500" />
        <h2 className="text-2xl font-bold text-white">Submission Received!</h2>
        <p className="text-neutral-400">Head over to the admin desk to see your score on the master leaderboard.</p>
      </div>
    );
  }

  if (!teamName) {
    return <EntryGate gameId={gameId} onEnter={setTeamName} />;
  }

  return (
    <>
      {gameId === "1" && (
        <Game1SpeedRun 
          teamName={teamName} 
          sessionId={sessionId} 
          config={config} 
          onComplete={() => setCompleted(true)} 
        />
      )}
      {gameId === "2" && (
        <Game2Cinematic 
          teamName={teamName} 
          sessionId={sessionId} 
          config={config} 
          onComplete={() => setCompleted(true)} 
        />
      )}
      {gameId === "3" && (
        <Game3AntigravityRace 
          teamName={teamName} 
          sessionId={sessionId} 
          config={config} 
          onComplete={() => setCompleted(true)} 
        />
      )}
      {!["1", "2", "3"].includes(gameId) && (
        <div className="flex-1 flex items-center justify-center text-red-500 text-center p-6">Invalid Game ID.</div>
      )}
    </>
  );
}

export default function PlayPage({ params }: { params: Promise<{ gameId: string }> }) {
  const { gameId } = use(params);
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center text-neutral-500">Loading...</div>}>
      <PlayerGameLogic gameId={gameId} />
    </Suspense>
  );
}
