
import React from 'react';

interface BottomNavProps {
  onHomeClick: () => void;
  onUploadClick: () => void;
  onSearchClick: () => void;
  onChatClick: () => void;
  onProfileClick: () => void;
  isHomeActive: boolean;
  isSearchActive: boolean;
  isChatActive: boolean;
  isProfileActive: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({ 
  onHomeClick,
  onUploadClick, 
  onSearchClick,
  onChatClick,
  onProfileClick,
  isHomeActive,
  isSearchActive,
  isChatActive,
  isProfileActive
}) => {
  return (
    <nav className="bg-black border-t border-white/10 h-20 flex items-center justify-around px-2 relative z-[110]">
      <button 
        onClick={onHomeClick}
        className={`flex flex-col items-center justify-center w-full h-full transition-all duration-300 ${isHomeActive ? 'text-white' : 'text-white/40'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill={isHomeActive ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      </button>

      <button 
        onClick={onSearchClick}
        className={`flex flex-col items-center justify-center w-full h-full transition-all duration-300 ${isSearchActive ? 'text-white' : 'text-white/40'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill={isSearchActive ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>
      
      <button onClick={onUploadClick} className="flex flex-col items-center justify-center w-full h-full">
        <div className="w-12 h-12 bg-white rounded-[18px] flex items-center justify-center text-black shadow-[0_8px_30px_rgba(255,255,255,0.2)] transform active:scale-90 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </button>
      
      <button 
        onClick={onChatClick}
        className={`flex flex-col items-center justify-center w-full h-full transition-all duration-300 ${isChatActive ? 'text-white' : 'text-white/40'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill={isChatActive ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </button>
      
      <button 
        onClick={onProfileClick}
        className="flex flex-col items-center justify-center w-full h-full group"
      >
        <div className={`w-9 h-9 rounded-full border-2 overflow-hidden active:scale-95 transition-all ${isProfileActive ? 'border-white scale-110 shadow-[0_0_20px_rgba(255,255,255,0.4)]' : 'border-white/20'}`}>
          <img src="https://picsum.photos/seed/me/100" alt="profile" className="w-full h-full object-cover" />
        </div>
      </button>
    </nav>
  );
};

export default BottomNav;
