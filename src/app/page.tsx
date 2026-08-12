import Link from "next/link";
import { ShieldAlert, Gamepad2 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col items-center justify-center p-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            TechQuest 2.0
          </h1>
          <p className="text-neutral-400 text-lg">
            Real-time Gamified Event Platform
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 pt-8">
          <Link 
            href="/admin"
            className="flex items-center justify-center space-x-3 p-4 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-blue-500/50 hover:bg-neutral-800/80 transition-all group"
          >
            <ShieldAlert className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
            <span className="text-xl font-semibold">Admin Dashboard</span>
          </Link>
          
          <div className="p-4 bg-neutral-900/50 border border-neutral-800/50 rounded-xl flex items-center justify-center space-x-3 text-neutral-500 cursor-not-allowed">
             <Gamepad2 className="w-6 h-6" />
             <span className="text-xl font-semibold">Scan QR to Play</span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 w-full text-center">
        <p className="text-neutral-500 text-sm font-medium tracking-wide">
          Developed by <span className="text-blue-400 font-semibold">Arsalan Mir</span>
        </p>
      </div>
    </div>
  );
}
