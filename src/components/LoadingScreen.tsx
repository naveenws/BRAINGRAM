import React from 'react';

const LoadingScreen: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(91,108,255,0.25),_transparent_45%),#060814] text-white px-6">
    <div className="w-full max-w-sm rounded-[32px] border border-white/10 bg-white/10 backdrop-blur-xl p-8 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-[#5B6CFF] via-[#7C4DFF] to-[#00D4AA] text-2xl font-black shadow-lg">
        B
      </div>
      <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-[#5B6CFF] via-[#7C4DFF] to-[#00D4AA]" />
      </div>
      <div className="space-y-3">
        <div className="h-3 w-3/4 rounded-full bg-white/20" />
        <div className="h-3 w-1/2 rounded-full bg-white/10" />
      </div>
    </div>
  </div>
);

export default LoadingScreen;
