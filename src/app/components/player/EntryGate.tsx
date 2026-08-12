"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

interface Props {
  onEnter: (teamName: string) => void;
  gameId: string;
}

export default function EntryGate({ onEnter, gameId }: Props) {
  const [teamName, setTeamName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (teamName.trim().length > 0) {
      onEnter(teamName.trim());
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-neutral-900 to-black">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Game {gameId}
          </h1>
          <p className="text-neutral-400">Enter your team name to begin.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Team Name"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-4 text-white text-lg focus:outline-none focus:border-blue-500 transition-colors shadow-inner"
            required
            autoFocus
          />
          <button
            type="submit"
            disabled={!teamName.trim()}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl px-4 py-4 font-bold text-lg flex items-center justify-center space-x-2 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]"
          >
            <span>Start Game</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
