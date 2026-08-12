export default function PlayerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black flex justify-center overflow-hidden">
      {/* 9:16 aspect ratio container constraint for desktop viewing, 
          full width on actual mobile devices. */}
      <div className="w-full h-[100dvh] sm:max-w-[430px] bg-neutral-950 text-white relative shadow-2xl flex flex-col border-x border-neutral-900">
        {children}
      </div>
    </div>
  );
}
