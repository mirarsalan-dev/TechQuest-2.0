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
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Session Control</h2>
        <p className="text-neutral-400">Manage your active event sessions.</p>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col space-y-6">
        {activeSessionId ? (
          <div className="flex flex-col space-y-4">
            <div className="flex items-center justify-between bg-green-500/10 border border-green-500/20 p-4 rounded-lg">
              <div>
                <p className="text-green-400 font-medium">Session Active</p>
                <p className="text-white text-lg font-mono tracking-wider mt-1">{activeSessionId}</p>
              </div>
              <div className="animate-pulse w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
            </div>
            
            <button 
              onClick={handleEndSession}
              disabled={loading}
              className="flex items-center justify-center space-x-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 py-3 px-4 rounded-lg transition-colors"
            >
              <StopCircle className="w-5 h-5" />
              <span>End Session</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col space-y-6">
            <button 
              onClick={handleStartSession}
              disabled={loading}
              className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white py-4 px-6 rounded-lg transition-colors font-semibold text-lg shadow-lg shadow-blue-500/20"
            >
              <PlayCircle className="w-6 h-6" />
              <span>Start New Session</span>
            </button>

            <div className="flex items-center space-x-4">
              <div className="h-px bg-neutral-800 flex-1"></div>
              <span className="text-neutral-500 text-sm uppercase tracking-widest font-medium">OR RESUME</span>
              <div className="h-px bg-neutral-800 flex-1"></div>
            </div>

            <div className="flex space-x-2">
              <input 
                type="text" 
                placeholder="Enter Session ID..." 
                value={localSessionId}
                onChange={(e) => setLocalSessionId(e.target.value)}
                className="flex-1 bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button 
                onClick={handleResumeSession}
                className="bg-neutral-800 hover:bg-neutral-700 text-white px-6 rounded-lg transition-colors flex items-center justify-center"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
