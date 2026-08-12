export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#05050a] text-neutral-100 flex flex-col relative overflow-hidden">
      {/* Immersive background elements for Spatial UI feel */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <header className="border-b border-white/5 bg-white/[0.02] backdrop-blur-3xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <h1 className="text-xl font-medium tracking-tight text-white/90 flex items-center space-x-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 border border-white/20 shadow-inner backdrop-blur-md">
              <span className="font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">TQ</span>
            </div>
            <span className="tracking-wide">Admin Workspace</span>
          </h1>
        </div>
      </header>
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full relative z-10">
        {children}
      </main>
    </div>
  );
}
