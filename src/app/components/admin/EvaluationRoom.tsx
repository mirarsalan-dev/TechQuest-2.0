"use client";

import { useState, useEffect } from "react";
import { subscribeToSubmissions, updateSubmissionScore } from "@/lib/db";
import { CheckCircle2, CircleDashed } from "lucide-react";

interface Props {
  activeSessionId: string | null;
}

const RUBRICS: Record<string, { label: string; max: number; key: string }[]> = {
  "1": [
    { label: "Visual Accuracy", max: 50, key: "visual_accuracy" },
    { label: "Functionality", max: 30, key: "functionality" },
    { label: "Speed Bonus (Auto)", max: 20, key: "speed_bonus" }
  ],
  "2": [
    { label: "Creativity & Style", max: 40, key: "creativity" },
    { label: "Similarity to Target", max: 40, key: "similarity" },
    { label: "Execution", max: 20, key: "execution" }
  ],
  "3": [
    { label: "Correct Output", max: 60, key: "correct_output" },
    { label: "Code Efficiency", max: 20, key: "efficiency" },
    { label: "Speed Bonus (Auto)", max: 20, key: "speed_bonus" }
  ]
};

export default function EvaluationRoom({ activeSessionId }: Props) {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [selectedSub, setSelectedSub] = useState<any | null>(null);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!activeSessionId) return;
    const unsubscribe = subscribeToSubmissions(activeSessionId, (subs) => {
      setSubmissions(subs);
      // Update selected sub if it changed
      setSelectedSub((prev: any) => {
        if (!prev) return null;
        return subs.find((s: any) => s.id === prev.id) || null;
      });
    });
    return () => unsubscribe();
  }, [activeSessionId]);

  const handleSelect = (sub: any) => {
    setSelectedSub(sub);
    setScores(sub.score_breakdown || {});
  };

  const handleSaveScore = async () => {
    if (!selectedSub) return;
    setSaving(true);
    
    // Calculate total
    const total = Object.values(scores).reduce((acc, curr) => acc + (Number(curr) || 0), 0);
    
    try {
      await updateSubmissionScore(selectedSub.id, scores, total);
      alert("Score saved!");
    } catch (e) {
      console.error(e);
      alert("Error saving score.");
    }
    setSaving(false);
  };

  if (!activeSessionId) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4 py-20 text-neutral-500">
        <p className="text-lg">Please start or resume a session first.</p>
      </div>
    );
  }

  const unratedCount = submissions.filter((s) => !s.evaluated).length;

  return (
    <div className="flex flex-col h-[calc(100vh-200px)]">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">Evaluation Room</h2>
        <p className="text-neutral-400">
          Review and score incoming submissions. <span className="text-blue-400 font-medium">{unratedCount} pending.</span>
        </p>
      </div>

      <div className="flex flex-1 gap-6 min-h-0">
        {/* Submissions List */}
        <div className="w-1/3 bg-neutral-950 border border-neutral-800 rounded-xl overflow-y-auto p-4 space-y-3">
          {submissions.length === 0 ? (
            <p className="text-neutral-500 text-center mt-10">No submissions yet.</p>
          ) : (
            submissions.map((sub) => (
              <div 
                key={sub.id} 
                onClick={() => handleSelect(sub)}
                className={`p-4 rounded-lg cursor-pointer border transition-colors ${
                  selectedSub?.id === sub.id 
                    ? "bg-blue-500/10 border-blue-500/50" 
                    : "bg-neutral-900 border-neutral-800 hover:border-neutral-700"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-white">{sub.team_name}</span>
                  {sub.evaluated ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : (
                    <CircleDashed className="w-5 h-5 text-yellow-500" />
                  )}
                </div>
                <div className="text-xs text-neutral-400">Game {sub.game_id} • Score: {sub.total_game_score || 0}/100</div>
              </div>
            ))
          )}
        </div>

        {/* Evaluation Panel */}
        <div className="flex-1 bg-neutral-950 border border-neutral-800 rounded-xl p-6 overflow-y-auto">
          {selectedSub ? (
            <div className="space-y-6">
              <div className="border-b border-neutral-800 pb-4">
                <h3 className="text-xl font-bold text-white mb-1">{selectedSub.team_name}</h3>
                <p className="text-neutral-400 text-sm">Game {selectedSub.game_id}</p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-neutral-400 uppercase tracking-wider mb-3">Submission Data</h4>
                <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-lg text-neutral-200 whitespace-pre-wrap font-mono text-sm">
                  {selectedSub.submission_data || "No text data provided."}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-neutral-400 uppercase tracking-wider mb-4">Scoring Rubric</h4>
                <div className="space-y-6">
                  {RUBRICS[selectedSub.game_id]?.map((rubric) => (
                    <div key={rubric.key} className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <label className="text-neutral-200 font-medium">{rubric.label}</label>
                        <span className="text-blue-400 font-bold">
                          {scores[rubric.key] || 0} <span className="text-neutral-500 text-xs font-normal">/ {rubric.max}</span>
                        </span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max={rubric.max} 
                        value={scores[rubric.key] || 0}
                        onChange={(e) => setScores({ ...scores, [rubric.key]: parseInt(e.target.value) })}
                        disabled={rubric.key === "speed_bonus"} // Speed bonus should be auto, but admins can see it
                        className="w-full accent-blue-500"
                      />
                      {rubric.key === "speed_bonus" && (
                        <p className="text-xs text-neutral-500 italic">Auto-calculated based on submission time.</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-neutral-800 flex justify-between items-center">
                <div className="text-2xl font-black text-white">
                  Total: <span className="text-emerald-400">{Object.values(scores).reduce((a, b) => a + (Number(b) || 0), 0)}</span><span className="text-neutral-600 text-lg">/100</span>
                </div>
                <button 
                  onClick={handleSaveScore}
                  disabled={saving}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Submit Score"}
                </button>
              </div>

            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-neutral-500">
              Select a submission to evaluate.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
