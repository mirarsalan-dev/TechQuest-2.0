"use client";

import { useState, useEffect } from "react";
import { updateGameConfig } from "@/lib/db";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { Save } from "lucide-react";

interface Props {
  activeSessionId: string | null;
}

export default function GameEditor({ activeSessionId }: Props) {
  const [config, setConfig] = useState({
    game1Image: "",
    game2Phrase: "",
    game3Logic: ""
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!activeSessionId) return;

    const fetchConfig = async () => {
      const snap = await getDoc(doc(db, "sessions", activeSessionId));
      if (snap.exists()) {
        const data = snap.data().gameConfigs || {};
        setConfig({
          game1Image: data.game1Image || "",
          game2Phrase: data.game2Phrase || "A cyberpunk city at dawn",
          game3Logic: data.game3Logic || "Find the hidden file"
        });
      }
    };
    fetchConfig();
  }, [activeSessionId]);

  const handleSave = async () => {
    if (!activeSessionId) return;
    setSaving(true);
    try {
      await updateGameConfig(activeSessionId, 0, config);
      alert("Configuration saved successfully.");
    } catch (e) {
      console.error(e);
      alert("Failed to save configuration.");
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Game Editor</h2>
          <p className="text-neutral-400">Configure parameters for each game in this session.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={saving}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Config"}</span>
        </button>
      </div>

      <div className="space-y-6">
        {/* Game 1 */}
        <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 space-y-3">
          <h3 className="text-lg font-semibold text-white">Game 1: UI Speed Run</h3>
          <div>
            <label className="block text-sm text-neutral-400 mb-1">Reference UI Image URL</label>
            <input 
              type="text" 
              value={config.game1Image}
              onChange={(e) => setConfig({...config, game1Image: e.target.value})}
              placeholder="https://example.com/ui-reference.png"
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Game 2 */}
        <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 space-y-3">
          <h3 className="text-lg font-semibold text-white">Game 2: Cinematic Telephone</h3>
          <div>
            <label className="block text-sm text-neutral-400 mb-1">Target Cinematic Phrase</label>
            <input 
              type="text" 
              value={config.game2Phrase}
              onChange={(e) => setConfig({...config, game2Phrase: e.target.value})}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Game 3 */}
        <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 space-y-3">
          <h3 className="text-lg font-semibold text-white">Game 3: Antigravity Race</h3>
          <div>
            <label className="block text-sm text-neutral-400 mb-1">Terminal Objective Logic</label>
            <input 
              type="text" 
              value={config.game3Logic}
              onChange={(e) => setConfig({...config, game3Logic: e.target.value})}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
