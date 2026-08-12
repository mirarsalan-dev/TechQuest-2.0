"use client";

import { useState, useEffect } from "react";
import { submitPlayerResult } from "@/lib/db";
import { ReactTerminal, TerminalContextProvider } from "react-terminal";
import { Terminal, Send, Clock } from "lucide-react";

interface Props {
  teamName: string;
  sessionId: string;
  config: any;
  onComplete: () => void;
}

const TOTAL_TIME = 5 * 60; // 5 minutes in seconds for quick puzzle
const MAX_SPEED_BONUS = 20;

export default function Game3AntigravityRace({ teamName, sessionId, config, onComplete }: Props) {
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [commandLog, setCommandLog] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [currentDir, setCurrentDir] = useState("~");
  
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

  // Basic Virtual File System for puzzle
  const fileSystem: any = {
    "~": {
      "secret.txt": "You found the secret! The password is: TECHQUEST2026",
      "logs": {
        "error.log": "System failure at sector 7G",
        "system.log": "Booting Antigravity OS..."
      }
    }
  };

  const getDir = (path: string) => {
    if (path === "~") return fileSystem["~"];
    if (path === "~/logs") return fileSystem["~"]["logs"];
    return null;
  };

  const commands = {
    help: () => {
      setCommandLog(prev => [...prev, "help"]);
      return "Available commands: ls, cd, cat, pwd, whoami, clear";
    },
    whoami: () => {
      setCommandLog(prev => [...prev, "whoami"]);
      return `team_${teamName.toLowerCase().replace(/\s+/g, '_')}`;
    },
    pwd: () => {
      setCommandLog(prev => [...prev, "pwd"]);
      return currentDir;
    },
    ls: () => {
      setCommandLog(prev => [...prev, "ls"]);
      const dir = getDir(currentDir);
      if (!dir) return "Error reading directory";
      return Object.keys(dir).join("  ");
    },
    cd: (dirName: string) => {
      setCommandLog(prev => [...prev, `cd ${dirName}`]);
      if (!dirName || dirName === "~") {
        setCurrentDir("~");
        return "";
      }
      if (dirName === "..") {
        if (currentDir === "~/logs") setCurrentDir("~");
        return "";
      }
      if (currentDir === "~" && dirName === "logs") {
        setCurrentDir("~/logs");
        return "";
      }
      return `cd: ${dirName}: No such file or directory`;
    },
    cat: (fileName: string) => {
      setCommandLog(prev => [...prev, `cat ${fileName}`]);
      const dir = getDir(currentDir);
      if (!dir || !dir[fileName]) return `cat: ${fileName}: No such file or directory`;
      if (typeof dir[fileName] === "object") return `cat: ${fileName}: Is a directory`;
      return dir[fileName];
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    
    // Calculate speed bonus
    const speedBonus = Math.max(0, Math.round((timeLeft / TOTAL_TIME) * MAX_SPEED_BONUS));

    try {
      await submitPlayerResult(
        teamName, 
        sessionId, 
        "3", 
        `Terminal Log:\n${commandLog.join("\n")}`, 
        speedBonus
      );
      onComplete();
    } catch (e) {
      console.error(e);
      alert("Failed to submit. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-black">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-neutral-800 bg-neutral-900/50">
        <div>
          <h2 className="font-bold text-white leading-tight">Antigravity Race</h2>
          <p className="text-xs text-neutral-400">{teamName}</p>
        </div>
        <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full font-mono text-lg font-bold ${
          timeLeft < 60 ? "bg-red-500/20 text-red-500" : "bg-emerald-500/20 text-emerald-400"
        }`}>
          <Clock className="w-4 h-4" />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      <div className="p-3 bg-neutral-900/30 border-b border-neutral-900 text-sm text-emerald-500/80 font-mono">
        Objective: {config?.game3Logic || "Find the secret password"}
      </div>

      {/* Terminal UI */}
      <div className="flex-1 p-4 overflow-hidden flex flex-col">
        <div className="flex-1 rounded-xl overflow-hidden border border-neutral-800 relative shadow-2xl">
          <TerminalContextProvider>
           <ReactTerminal
             commands={commands}
             welcomeMessage="Antigravity OS (v2.0). Type 'help' to start."
             prompt={`[${teamName.replace(/\s+/g, '')}@antigravity ${currentDir}]$`}
             theme="material-dark"
             errorMessage="Command not found."
           />
          </TerminalContextProvider>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-4 bg-neutral-950 border-t border-neutral-900">
        <button
          onClick={handleSubmit}
          disabled={submitting || timeLeft <= 0}
          className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl py-4 font-bold flex items-center justify-center space-x-2 transition-colors shadow-[0_0_20px_rgba(16,185,129,0.2)]"
        >
          {submitting ? (
            <span>Transmitting...</span>
          ) : (
            <>
              <span>End Race & Submit Logs</span>
              <Terminal className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
