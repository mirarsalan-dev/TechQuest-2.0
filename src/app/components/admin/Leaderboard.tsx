"use client";

import { useState, useEffect } from "react";
import { subscribeToLeaderboard } from "@/lib/db";
import { Trophy } from "lucide-react";

interface Props {
  activeSessionId: string | null;
  isHistoryView?: boolean;
}

export default function Leaderboard({ activeSessionId, isHistoryView = false }: Props) {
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
      <div className="flex flex-col items-center justify-center h-full space-y-4 py-20 text-white/40">
        <p className="text-lg font-light tracking-wide">Please start or resume a session first.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {!isHistoryView && (
        <div>
          <h2 className="text-3xl font-light tracking-tight text-white/90 mb-2">Master Leaderboard</h2>
          <p className="text-white/50 text-lg font-light">Real-time rankings based on total score across all games.</p>
        </div>
      )}

      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-white/50 text-sm uppercase tracking-widest font-medium">
              <th className="py-5 px-6">Rank</th>
              <th className="py-5 px-6">Team Name</th>
              <th className="py-5 px-6 text-right">Total Score</th>
            </tr>
          </thead>
          <tbody>
            {teams.length === 0 ? (
              <tr>
                <td colSpan={3} className="py-12 text-center text-white/40 font-light italic text-lg">
                  No teams ranked yet. Generate leaderboard to update.
                </td>
              </tr>
            ) : (
              teams.map((team, idx) => (
                <tr 
                  key={team.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors duration-300 group"
                >
                  <td className="py-5 px-6">
                    <div className="flex items-center space-x-3">
                      {idx === 0 && <Trophy className="w-6 h-6 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />}
                      {idx === 1 && <Trophy className="w-6 h-6 text-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.5)]" />}
                      {idx === 2 && <Trophy className="w-6 h-6 text-amber-600 drop-shadow-[0_0_8px_rgba(217,119,6,0.5)]" />}
                      {idx > 2 && <span className="w-6 h-6"></span>}
                      <span className={`font-mono ${idx < 3 ? 'text-xl font-bold text-white' : 'text-lg text-white/40 group-hover:text-white/70 transition-colors'}`}>
                        #{idx + 1}
                      </span>
                    </div>
                  </td>
                  <td className="py-5 px-6 font-medium text-white/90 text-lg tracking-wide">{team.team_name}</td>
                  <td className="py-5 px-6 text-right font-mono font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                    {team.total_score}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
