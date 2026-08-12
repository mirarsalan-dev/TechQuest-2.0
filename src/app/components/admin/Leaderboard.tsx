"use client";

import { useState, useEffect } from "react";
import { subscribeToLeaderboard } from "@/lib/db";
import { Trophy } from "lucide-react";

interface Props {
  activeSessionId: string | null;
}

export default function Leaderboard({ activeSessionId }: Props) {
  const [teams, setTeams] = useState<any[]>([]);

  useEffect(() => {
    if (!activeSessionId) return;
    const unsubscribe = subscribeToLeaderboard(activeSessionId, (updatedTeams) => {
      setTeams(updatedTeams);
    });
    return () => unsubscribe();
  }, [activeSessionId]);

  if (!activeSessionId) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4 py-20 text-neutral-500">
        <p className="text-lg">Please start or resume a session first.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Master Leaderboard</h2>
          <p className="text-neutral-400">Real-time rankings based on total score across all games.</p>
        </div>
      </div>

      <div className="bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-neutral-900 border-b border-neutral-800 text-neutral-400 text-sm uppercase tracking-wider">
              <th className="py-4 px-6 font-semibold">Rank</th>
              <th className="py-4 px-6 font-semibold">Team Name</th>
              <th className="py-4 px-6 font-semibold text-right">Total Score</th>
            </tr>
          </thead>
          <tbody>
            {teams.length === 0 ? (
              <tr>
                <td colSpan={3} className="py-8 text-center text-neutral-500">
                  No teams ranked yet. Generate leaderboard to update.
                </td>
              </tr>
            ) : (
              teams.map((team, idx) => (
                <tr 
                  key={team.id}
                  className="border-b border-neutral-800/50 hover:bg-neutral-900/50 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      {idx === 0 && <Trophy className="w-5 h-5 text-yellow-400" />}
                      {idx === 1 && <Trophy className="w-5 h-5 text-gray-400" />}
                      {idx === 2 && <Trophy className="w-5 h-5 text-amber-600" />}
                      <span className={`font-bold ${idx < 3 ? 'text-lg' : 'text-neutral-400'}`}>#{idx + 1}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-medium text-white text-lg">{team.team_name}</td>
                  <td className="py-4 px-6 text-right font-black text-xl text-blue-400">{team.total_score}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
