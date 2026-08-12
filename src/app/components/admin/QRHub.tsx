"use client";

import { useState, useEffect } from "react";
import QRCode from "react-qr-code";

interface Props {
  activeSessionId: string | null;
}

export default function QRHub({ activeSessionId }: Props) {
  const [origin, setOrigin] = useState("");
  const [focusedGame, setFocusedGame] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Check if we're on localhost and prompt the user to change it if so
      const currentOrigin = window.location.origin;
      setOrigin(currentOrigin);
    }
  }, []);

  if (!activeSessionId) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4 py-20 text-neutral-500">
        <p className="text-lg">Please start or resume a session first.</p>
      </div>
    );
  }

  const games = [
    { id: "1", title: "Game 1: UI Speed Run" },
    { id: "2", title: "Game 2: Cinematic Telephone" },
    { id: "3", title: "Game 3: Antigravity Race" }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">QR Code Hub</h2>
          <p className="text-neutral-400">Scan these to enter the specific games for the active session.</p>
        </div>
        
        <div className="bg-neutral-900 border border-neutral-800 p-3 rounded-xl flex items-center space-x-3 w-full md:w-auto">
          <label className="text-sm text-neutral-400 whitespace-nowrap">Base URL:</label>
          <input 
            type="text" 
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            className="bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-1.5 text-white text-sm focus:outline-none focus:border-blue-500 w-full md:w-64"
            placeholder="http://192.168.1.X:3000"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {games.map((game) => {
          const url = `${origin}/play/${game.id}?session=${activeSessionId}`;
          const isFocused = focusedGame === game.id;
          const isOtherFocused = focusedGame !== null && !isFocused;

          return (
            <div 
              key={game.id} 
              className={`bg-neutral-950 border border-neutral-800 rounded-2xl p-6 flex flex-col items-center text-center space-y-4 shadow-xl transition-all duration-500 ease-in-out ${
                isFocused ? "scale-105 md:scale-125 z-10 shadow-2xl shadow-blue-500/20" : isOtherFocused ? "scale-90 opacity-40 blur-[2px]" : ""
              }`}
            >
              <h3 className="text-lg font-semibold text-white h-14 flex items-center">{game.title}</h3>
              <div className="bg-white p-4 rounded-xl">
                <QRCode value={url} size={180} />
              </div>
              <a 
                href={url} 
                target="_blank" 
                rel="noreferrer"
                className="text-sm text-blue-400 hover:text-blue-300 break-all bg-blue-500/10 px-3 py-2 rounded-lg"
              >
                {url}
              </a>
              
              <div className="w-full pt-2">
                {isFocused ? (
                  <button 
                    onClick={() => setFocusedGame(null)}
                    className="w-full px-4 py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-bold rounded-lg transition-colors"
                  >
                    Ack
                  </button>
                ) : (
                  <button 
                    onClick={() => setFocusedGame(game.id)}
                    disabled={isOtherFocused}
                    className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Display
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
