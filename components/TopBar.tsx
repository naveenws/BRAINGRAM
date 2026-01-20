
import React from 'react';

interface TopBarProps {
  isVisible: boolean;
  onNotificationClick: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ isVisible, onNotificationClick }) => {
  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[120] h-16 flex items-center justify-between px-5 bg-black border-b border-white/5 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-xl transform rotate-2">
          <span className="text-black font-black text-lg">B</span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-base font-black tracking-tighter text-white leading-none">
            BrainGram
          </h1>
          <span className="text-[7px] font-black text-blue-500 uppercase tracking-[0.3em] mt-1">Intelligence Feed</span>
        </div>
      </div>
      
      <div className="flex items-center">
        <button 
          onClick={onNotificationClick}
          className="relative p-2.5 bg-white/5 rounded-xl text-white/60 hover:text-white transition-all border border-white/5 active:scale-90"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-blue-500 rounded-full border border-black animate-pulse"></span>
        </button>
      </div>
    </header>
  );
};

export default TopBar;
