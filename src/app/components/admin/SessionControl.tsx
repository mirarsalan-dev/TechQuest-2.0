"use client";

import { useState } from "react";
import { createSession, endSession, generateSessionId } from "@/lib/db";
import { PlayCircle, StopCircle, RefreshCw } from "lucide-react";

interface Props {
  activeSessionId: string | null;
  setActiveSessionId: (id: string | null) => void;
}

export default function SessionControl({ activeSessionId, setActiveSessionId }: Props) {
  const [loading, setLoading] = useState(false);
  const [localSessionId, setLocalSessionId] = useState<string>("");

  const handleStartSession = async () => {
    setLoading(true);
    const newSessionId = generateSessionId();
    try {
      await createSession(newSessionId);
      setActiveSessionId(newSessionId);
    } catch (e) {
      console.error(e);
      alert("Failed to start session. Check console.");
    }
    setLoading(false);
  };

  const handleEndSession = async () => {
    if (!activeSessionId) return;
    if (!confirm("Are you sure you want to end the current session?")) return;
    
    setLoading(true);
    try {
      await endSession(activeSessionId);
      setActiveSessionId(null);
    } catch (e) {
      console.error(e);
      alert("Failed to end session.");
    }
    setLoading(false);
  };

  const handleResumeSession = () => {
    if (localSessionId.trim()) {
      setActiveSessionId(localSessionId.trim());
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-light tracking-tight text-white/90 mb-2">Session Control</h2>
        <p className="text-white/50 text-lg font-light">Manage your active event sessions.</p>
      </div>

      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 lg:p-10 flex flex-col space-y-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
        {activeSessionId ? (
          <div className="flex flex-col space-y-6">
            <div className="relative overflow-hidden flex items-center justify-between bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl shadow-[0_0_40px_rgba(16,185,129,0.1)]">
              {/* Subtle animated sweep */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/5 to-transparent -translate-x-[100%] animate-[shimmer_3s_infinite]" />
              
              <div className="relative z-10">
                <p className="text-emerald-400 font-medium tracking-wide uppercase text-sm mb-1">Session Active</p>
                <p className="text-white text-2xl font-mono tracking-wider font-light">{activeSessionId}</p>
              </div>
              <div className="relative z-10 flex items-center justify-center">
                <div className="absolute w-8 h-8 rounded-full bg-emerald-500/20 animate-ping" />
                <div className="w-4 h-4 rounded-full bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.8)]" />
              </div>
            </div>
            
            <button 
              onClick={handleEndSession}
              disabled={loading}
              className="group relative flex items-center justify-center space-x-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 py-4 px-6 rounded-2xl transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/10 transition-colors duration-300" />
              <StopCircle className="w-6 h-6 relative z-10" />
              <span className="text-lg font-medium tracking-wide relative z-10">End Session</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col space-y-8">
            <button 
              onClick={handleStartSession}
              disabled={loading}
              className="group relative flex items-center justify-center space-x-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 py-5 px-6 rounded-2xl transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.05)] hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <PlayCircle className="w-7 h-7 relative z-10" />
              <span className="text-xl font-light tracking-wide relative z-10">Start New Session</span>
            </button>

            <div className="flex items-center space-x-4 opacity-50">
              <div className="h-px bg-gradient-to-r from-transparent to-white/20 flex-1"></div>
              <span className="text-white/50 text-sm uppercase tracking-widest font-medium">OR RESUME</span>
              <div className="h-px bg-gradient-to-l from-transparent to-white/20 flex-1"></div>
            </div>

            <div className="flex space-x-3">
              <input 
                type="text" 
                placeholder="Enter Session ID..." 
                value={localSessionId}
                onChange={(e) => setLocalSessionId(e.target.value)}
                className="flex-1 bg-black/20 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/30 focus:outline-none focus:border-white/30 focus:bg-white/5 transition-all duration-300 text-lg font-light tracking-wider"
              />
              <button 
                onClick={handleResumeSession}
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 rounded-2xl transition-all duration-300 flex items-center justify-center group"
              >
                <RefreshCw className="w-6 h-6 group-hover:rotate-180 transition-transform duration-700 ease-in-out" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
