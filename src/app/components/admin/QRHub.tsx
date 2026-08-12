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

      {/* Fullscreen Overlay */}
      {focusedGame && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md">
          {games
            .filter((g) => g.id === focusedGame)
            .map((game) => {
              const url = `${origin}/play/${game.id}?session=${activeSessionId}`;
              return (
                <div key={game.id} className="flex flex-col items-center space-y-8 p-6">
                  <h2 className="text-3xl md:text-5xl font-bold text-white text-center">{game.title}</h2>
                  <div className="bg-white p-6 md:p-8 rounded-3xl shadow-2xl shadow-blue-500/50">
                    <QRCode value={url} size={400} />
                  </div>
                  <p className="text-lg md:text-2xl text-blue-400 text-center break-all px-4">{url}</p>
                  <button
                    onClick={() => setFocusedGame(null)}
                    className="px-12 py-4 bg-neutral-800 hover:bg-neutral-700 text-white text-xl font-bold rounded-xl transition-colors mt-8"
                  >
                    Back
                  </button>
                </div>
              );
            })}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {games.map((game) => {
          const url = `${origin}/play/${game.id}?session=${activeSessionId}`;

          return (
            <div 
              key={game.id} 
              className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 flex flex-col items-center text-center space-y-4 shadow-xl"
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
                <button 
                  onClick={() => setFocusedGame(game.id)}
                  className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors"
                >
                  Display
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
