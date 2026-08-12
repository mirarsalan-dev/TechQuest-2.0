import Link from "next/link";
import { ShieldAlert, Gamepad2, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05050a] text-neutral-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />

      <div className="relative z-10 w-full max-w-lg bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-10 lg:p-12 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]">
        <div className="space-y-6 mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-br from-white/20 to-white/5 border border-white/20 shadow-inner mb-2">
            <Sparkles className="w-8 h-8 text-white/80" />
          </div>
          <h1 className="text-5xl font-light tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
            TechQuest <span className="font-bold bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 text-transparent">2.0</span>
          </h1>
          <p className="text-white/50 text-xl font-light tracking-wide">
            Real-time Gamified Event Platform
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5">
          <Link 
            href="/admin"
            className="group relative flex items-center justify-center space-x-4 p-5 bg-white/5 border border-white/10 rounded-2xl transition-all duration-500 overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.02)] hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <ShieldAlert className="w-7 h-7 text-white/70 group-hover:text-white transition-colors relative z-10" />
            <span className="text-xl font-light tracking-wide text-white/90 group-hover:text-white relative z-10">Admin Workspace</span>
          </Link>
          
          <div className="relative flex items-center justify-center space-x-4 p-5 bg-white/[0.02] border border-white/5 rounded-2xl text-white/30 cursor-not-allowed overflow-hidden">
            <Gamepad2 className="w-7 h-7" />
            <span className="text-xl font-light tracking-wide">Scan QR to Play</span>
            <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.02)_10px,rgba(255,255,255,0.02)_20px)] opacity-50 pointer-events-none" />
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 w-full text-center z-10">
        <p className="text-white/30 text-sm font-light tracking-widest uppercase">
          Developed by <span className="text-white/60 font-medium">Arsalan Mir</span>
        </p>
      </div>
    </div>
  );
}
