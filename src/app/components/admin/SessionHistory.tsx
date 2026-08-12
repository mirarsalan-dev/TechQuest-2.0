"use client";

import { useState, useEffect } from "react";
import { subscribeToAllSessions } from "@/lib/db";
import { History, ChevronRight, Activity, Archive } from "lucide-react";
import Leaderboard from "./Leaderboard";

export default function SessionHistory() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToAllSessions((data) => {
      setSessions(data);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div>
        <h2 className="text-3xl font-light tracking-tight text-white/90 mb-2">Session History</h2>
        <p className="text-white/50 text-lg font-light">View past and active sessions and their leaderboards.</p>
      </div>

      <div className="flex-1 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 lg:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] flex flex-col lg:flex-row gap-8 overflow-hidden">
        
        {/* Session List */}
        <div className="w-full lg:w-1/3 flex flex-col max-h-[600px] border-r border-white/10 pr-8 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          <h3 className="text-xl font-medium text-white/70 mb-4 flex items-center gap-2">
            <History className="w-5 h-5" /> All Sessions
          </h3>
          <div className="space-y-4">
            {sessions.map(session => (
              <button
                key={session.id}
                onClick={() => setSelectedSessionId(session.id)}
                className={`w-full text-left p-4 rounded-2xl transition-all duration-300 border flex flex-col gap-2 relative overflow-hidden group ${
                  selectedSessionId === session.id
                    ? "bg-white/10 border-white/20 shadow-inner"
                    : "bg-white/5 border-transparent hover:bg-white/10 hover:border-white/10"
                }`}
              >
                <div className="flex justify-between items-center relative z-10">
                  <span className="font-mono text-white/90 font-light">{session.id}</span>
                  <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${selectedSessionId === session.id ? "text-white" : "text-white/30 group-hover:text-white/60 group-hover:translate-x-1"}`} />
                </div>
                <div className="flex items-center gap-2 text-sm relative z-10">
                  {session.status === 'active' ? (
                    <span className="text-emerald-400 flex items-center gap-1"><Activity className="w-3 h-3" /> Active</span>
                  ) : (
                    <span className="text-white/50 flex items-center gap-1"><Archive className="w-3 h-3" /> Ended</span>
                  )}
                  <span className="text-white/30 text-xs">
                     {session.createdAt?.toDate ? session.createdAt.toDate().toLocaleDateString() : 'Unknown date'}
                  </span>
                </div>
              </button>
            ))}
            {sessions.length === 0 && (
              <p className="text-white/30 italic text-center py-8">No sessions found.</p>
            )}
          </div>
        </div>

        {/* Selected Session Leaderboard */}
        <div className="w-full lg:w-2/3 max-h-[600px] overflow-y-auto pl-4 lg:pl-8 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {selectedSessionId ? (
            <div className="h-full flex flex-col pb-8">
              <Leaderboard activeSessionId={selectedSessionId} isHistoryView={true} />
            </div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-white/30 gap-4">
              <History className="w-16 h-16 opacity-30" />
              <p className="text-xl font-light">Select a session to view its leaderboard</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
