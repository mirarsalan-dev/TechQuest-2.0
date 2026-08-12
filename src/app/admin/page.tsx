"use client";

import { useState } from "react";
import SessionControl from "@/app/components/admin/SessionControl";
import GameEditor from "@/app/components/admin/GameEditor";
import QRHub from "@/app/components/admin/QRHub";
import EvaluationRoom from "@/app/components/admin/EvaluationRoom";
import Leaderboard from "@/app/components/admin/Leaderboard";
import { LayoutDashboard, Settings, QrCode, ClipboardCheck, Trophy } from "lucide-react";

type Tab = "overview" | "editor" | "qr" | "evaluate" | "leaderboard";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  const navItems = [
    { id: "overview", label: "Session Control", icon: LayoutDashboard },
    { id: "editor", label: "Game Editor", icon: Settings },
    { id: "qr", label: "QR Hub", icon: QrCode },
    { id: "evaluate", label: "Evaluation Room", icon: ClipboardCheck },
    { id: "leaderboard", label: "Leaderboard", icon: Trophy },
  ] as const;

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar Navigation */}
      <aside className="lg:w-64 flex-shrink-0">
        <nav className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2 overflow-x-auto pb-4 lg:pb-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                    : "text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-h-[600px] bg-neutral-900 border border-neutral-800 rounded-2xl p-6 lg:p-8 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10">
          {activeTab === "overview" && <SessionControl activeSessionId={activeSessionId} setActiveSessionId={setActiveSessionId} />}
          {activeTab === "editor" && <GameEditor activeSessionId={activeSessionId} />}
          {activeTab === "qr" && <QRHub activeSessionId={activeSessionId} />}
          {activeTab === "evaluate" && <EvaluationRoom activeSessionId={activeSessionId} />}
          {activeTab === "leaderboard" && <Leaderboard activeSessionId={activeSessionId} />}
        </div>
      </div>
    </div>
  );
}
