"use client";

import { useState } from "react";
import { submitPlayerResult } from "@/lib/db";
import { Send, Sparkles } from "lucide-react";

interface Props {
  teamName: string;
  sessionId: string;
  config: any;
  onComplete: () => void;
}

export default function Game2Cinematic({ teamName, sessionId, config, onComplete }: Props) {
  const [prompt, setPrompt] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!prompt.trim()) return;
    setSubmitting(true);
    
    // Speed bonus not strongly emphasized for game 2 based on user prompt, but we set it to 0. 
    // Wait, rubric says: Game 2: Creativity/Style (40pts) + Similarity to Target (40pts) + Execution (20pts).
    // So speed bonus = 0
    const speedBonus = 0;

    try {
      await submitPlayerResult(teamName, sessionId, "2", prompt, speedBonus);
      onComplete();
    } catch (e) {
      console.error(e);
      alert("Failed to submit. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-neutral-950">
      {/* Header */}
      <div className="p-4 border-b border-neutral-800 bg-neutral-900/50 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-white leading-tight">Cinematic Telephone</h2>
          <p className="text-xs text-neutral-400">{teamName}</p>
        </div>
        <Sparkles className="w-5 h-5 text-purple-400" />
      </div>

      {/* Phrase Display */}
      <div className="flex-1 p-6 flex flex-col justify-center space-y-6">
        <p className="text-sm font-medium text-neutral-400 uppercase tracking-widest text-center">Your Target Phrase</p>
        <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl shadow-2xl relative overflow-hidden text-center">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
          <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-neutral-400 italic">
            &quot;{config?.game2Phrase || "No phrase configured"}&quot;
          </h3>
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-neutral-800 bg-neutral-900">
        <label className="block text-sm font-medium text-neutral-400 mb-2">Write your generation prompt:</label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A highly detailed cinematic shot of..."
          className="w-full h-40 bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 resize-none mb-4"
        />
        <button
          onClick={handleSubmit}
          disabled={submitting || !prompt.trim()}
          className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-xl py-4 font-bold flex items-center justify-center space-x-2 transition-colors shadow-lg shadow-purple-500/20"
        >
          {submitting ? (
            <span>Submitting...</span>
          ) : (
            <>
              <span>Submit Prompt</span>
              <Send className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
