"use client";

import { useState, useEffect } from "react";
import { submitPlayerResult } from "@/lib/db";
import { Clock, Send } from "lucide-react";

interface Props {
  teamName: string;
  sessionId: string;
  config: any;
  onComplete: () => void;
}

const TOTAL_TIME = 15 * 60; // 15 minutes in seconds
const MAX_SPEED_BONUS = 20;

export default function Game1SpeedRun({ teamName, sessionId, config, onComplete }: Props) {
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [prompt, setPrompt] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleSubmit = async () => {
    if (!prompt.trim()) return;
    setSubmitting(true);
    
    // Calculate speed bonus (proportional to time left)
    const speedBonus = Math.round((timeLeft / TOTAL_TIME) * MAX_SPEED_BONUS);

    try {
      await submitPlayerResult(teamName, sessionId, "1", prompt, speedBonus);
      onComplete();
    } catch (e) {
      console.error(e);
      alert("Failed to submit. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-neutral-950">
      {/* Header / Timer */}
      <div className="flex items-center justify-between p-4 border-b border-neutral-800 bg-neutral-900/50">
        <div>
          <h2 className="font-bold text-white leading-tight">UI Speed Run</h2>
          <p className="text-xs text-neutral-400">{teamName}</p>
        </div>
        <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full font-mono text-lg font-bold ${
          timeLeft < 60 ? "bg-red-500/20 text-red-500" : "bg-blue-500/20 text-blue-400"
        }`}>
          <Clock className="w-4 h-4" />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Image Area (Pinch to zoom usually handled by mobile browser if we allow it, but we can just make it overflow scroll) */}
      <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-black">
        {config?.game1Image ? (
          <img 
            src={config.game1Image} 
            alt="Reference UI" 
            className="max-w-full object-contain pointer-events-auto"
            style={{ touchAction: "pan-x pan-y pinch-zoom" }} // enables native pinch zoom on most mobile browsers
          />
        ) : (
          <div className="text-neutral-500 text-sm text-center">No reference image configured by Admin.</div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-neutral-800 bg-neutral-900">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Write your UI code or prompt here..."
          className="w-full h-32 bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500 resize-none mb-3"
          disabled={timeLeft <= 0}
        />
        <button
          onClick={handleSubmit}
          disabled={submitting || !prompt.trim() || timeLeft <= 0}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl py-3 font-bold flex items-center justify-center space-x-2 transition-colors shadow-lg shadow-blue-500/20"
        >
          {submitting ? (
            <span>Submitting...</span>
          ) : (
            <>
              <span>Submit Solution</span>
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
