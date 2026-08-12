"use client";

import { useState } from "react";
import SessionControl from "@/app/components/admin/SessionControl";
import GameEditor from "@/app/components/admin/GameEditor";
import QRHub from "@/app/components/admin/QRHub";
import EvaluationRoom from "@/app/components/admin/EvaluationRoom";
import Leaderboard from "@/app/components/admin/Leaderboard";
import SessionHistory from "@/app/components/admin/SessionHistory";
import { LayoutDashboard, Settings, QrCode, ClipboardCheck, Trophy, History } from "lucide-react";

type Tab = "overview" | "editor" | "qr" | "evaluate" | "leaderboard" | "history";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  const navItems = [
    { id: "overview", label: "Session Control", icon: LayoutDashboard },
    { id: "history", label: "Session History", icon: History },
    { id: "editor", label: "Game Editor", icon: Settings },
    { id: "qr", label: "QR Hub", icon: QrCode },
    { id: "evaluate", label: "Evaluation Room", icon: ClipboardCheck },
    { id: "leaderboard", label: "Leaderboard", icon: Trophy },
  ] as const;

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar Navigation */}
      <aside className="lg:w-72 flex-shrink-0">
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] p-4 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
          <nav className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2 overflow-x-auto pb-4 lg:pb-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-3 px-5 py-4 rounded-2xl transition-all duration-300 whitespace-nowrap group ${
                    isActive
                      ? "bg-white/10 text-white shadow-inner border border-white/5"
                      : "text-white/50 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <div className={`p-2 rounded-xl transition-colors duration-300 ${isActive ? "bg-white/10" : "bg-transparent group-hover:bg-white/5"}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium tracking-wide">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-h-[700px] bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-[2.5rem] p-8 lg:p-12 relative overflow-hidden shadow-[0_8px_32px_0_rgba(0,0,0,0.4)]">
        {/* Spatial glowing volumes inside main area */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

        <div className="relative z-10">
          {activeTab === "overview" && <SessionControl activeSessionId={activeSessionId} setActiveSessionId={setActiveSessionId} />}
          {activeTab === "history" && <SessionHistory />}
          {activeTab === "editor" && <GameEditor activeSessionId={activeSessionId} />}
          {activeTab === "qr" && <QRHub activeSessionId={activeSessionId} />}
          {activeTab === "evaluate" && <EvaluationRoom activeSessionId={activeSessionId} />}
          {activeTab === "leaderboard" && <Leaderboard activeSessionId={activeSessionId} />}
        </div>
      </div>
    </div>
  );
}
