
import React, { useState } from 'react';
import { UserStats } from '../types';

interface ProfilePageProps {
  user: {
    name: string;
    username: string;
    bio: string;
    avatar: string;
    stats: UserStats;
    following: Array<{ name: string, handle: string, avatar: string }>;
    followers: Array<{ name: string, handle: string, avatar: string }>;
  };
  onUpdateUser: (updates: Partial<ProfilePageProps['user']>) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onUpdateUser }) => {
  const [isViewingHistory, setIsViewingHistory] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isAvatarZoomed, setIsAvatarZoomed] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeList, setActiveList] = useState<'followers' | 'following' | null>(null);
  
  // Form State
  const [editName, setEditName] = useState(user.name);
  const [editUsername, setEditUsername] = useState(user.username);
  const [editBio, setEditBio] = useState(user.bio);

  const solvedHistory = [
    { id: 1, img: 'https://picsum.photos/seed/sol1/300/300', category: 'Math', title: 'Calculus Sprint', date: 'Today' },
    { id: 2, img: 'https://picsum.photos/seed/sol2/300/300', category: 'Logic', title: 'Grid Lock', date: 'Yesterday' },
    { id: 3, img: 'https://picsum.photos/seed/sol3/300/300', category: 'Business', title: 'Market Logic', date: '2d ago' },
    { id: 4, img: 'https://picsum.photos/seed/sol4/300/300', category: 'Words', title: 'Cryptic Verse', date: '3d ago' },
    { id: 5, img: 'https://picsum.photos/seed/sol5/300/300', category: 'Patterns', title: 'Sequence Flow', date: '1w ago' },
    { id: 6, img: 'https://picsum.photos/seed/sol6/300/300', category: 'Space', title: 'Orbit Path', date: '2w ago' },
  ];

  const handleSave = () => {
    onUpdateUser({ name: editName, username: editUsername, bio: editBio });
    setIsEditing(false);
  };

  const handleLogout = () => {
    if(confirm("Are you sure you want to log out of BrainGram?")) {
      alert("Logged out successfully.");
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-black animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-y-auto hide-scrollbar relative">
      
      {/* Zoomed Avatar */}
      {isAvatarZoomed && (
        <div className="fixed inset-0 z-[300] bg-black/95 flex items-center justify-center p-6 animate-in zoom-in duration-300" onClick={() => setIsAvatarZoomed(false)}>
          <img src={user.avatar} className="w-full max-w-sm aspect-square rounded-[60px] object-cover border-4 border-white/20 shadow-2xl" alt="zoomed avatar" />
        </div>
      )}

      {/* History Overlay */}
      {isViewingHistory && (
        <div className="fixed inset-0 z-[400] bg-black animate-in slide-in-from-bottom duration-500 flex flex-col">
          <div className="px-6 h-20 flex items-center justify-between border-b border-white/5 bg-zinc-950/50 backdrop-blur-3xl shrink-0">
             <div className="flex flex-col">
               <h3 className="text-white font-black text-xl tracking-tighter italic uppercase">Intelligence Logs</h3>
               <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">Archive Records</span>
             </div>
             <button onClick={() => setIsViewingHistory(false)} className="px-5 py-2.5 bg-white/5 rounded-2xl text-white/60 font-black text-[10px] uppercase tracking-widest border border-white/10 active:scale-90 transition-all">Close</button>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4 hide-scrollbar pb-32">
             {solvedHistory.map(item => (
               <div key={item.id} className="bg-zinc-900/50 border border-white/5 p-4 rounded-[32px] flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-white/10">
                    <img src={item.img} className="w-full h-full object-cover" alt={item.title} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <span className="text-blue-500 font-black text-[8px] uppercase tracking-widest">{item.category}</span>
                      <span className="text-white/20 text-[8px] font-black uppercase tracking-widest">{item.date}</span>
                    </div>
                    <h4 className="text-white font-black text-sm">{item.title}</h4>
                    <p className="text-white/40 text-[10px] mt-1 font-medium italic">Intellectual Conquest</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      )}

      {/* Settings Overlay */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-[400] bg-black animate-in slide-in-from-right duration-500 flex flex-col">
          <div className="px-6 h-20 flex items-center justify-between border-b border-white/5 bg-zinc-950/50 backdrop-blur-3xl shrink-0">
             <h3 className="text-white font-black text-xl tracking-tighter italic uppercase">Configurations</h3>
             <button onClick={() => setIsSettingsOpen(false)} className="px-5 py-2.5 bg-white/5 rounded-2xl text-white/60 font-black text-[10px] uppercase tracking-widest border border-white/10 active:scale-90 transition-all">Back</button>
          </div>
          <div className="flex-1 overflow-y-auto p-8 space-y-10 hide-scrollbar pb-32">
             <div className="space-y-4">
               <h4 className="text-white/20 text-[9px] font-black uppercase tracking-[0.4em] ml-2">Security</h4>
               <div className="bg-zinc-900/40 border border-white/5 rounded-[36px] overflow-hidden">
                  <button className="w-full p-6 text-left text-white/80 font-black text-sm border-b border-white/5 active:bg-white/5 flex justify-between items-center transition-colors">
                    Privacy Shield <span><svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 5l7 7-7 7" strokeWidth={3}/></svg></span>
                  </button>
                  <button className="w-full p-6 text-left text-white/80 font-black text-sm border-b border-white/5 active:bg-white/5 flex justify-between items-center transition-colors">
                    Two-Factor Auth <span><svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 5l7 7-7 7" strokeWidth={3}/></svg></span>
                  </button>
               </div>
             </div>
             
             <div className="space-y-4">
               <h4 className="text-white/20 text-[9px] font-black uppercase tracking-[0.4em] ml-2">Preferences</h4>
               <div className="bg-zinc-900/40 border border-white/5 rounded-[36px] overflow-hidden">
                  <div className="w-full p-6 flex justify-between items-center">
                    <span className="text-white/80 font-black text-sm">Haptic Feedback</span>
                    <div className="w-12 h-6 bg-blue-600 rounded-full relative">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <button className="w-full p-6 text-left text-white/80 font-black text-sm active:bg-white/5 flex justify-between items-center transition-colors">
                    Clear Cache <span><svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 5l7 7-7 7" strokeWidth={3}/></svg></span>
                  </button>
               </div>
             </div>

             <div className="pt-4">
               <button onClick={handleLogout} className="w-full py-5 bg-red-500/10 border border-red-500/30 text-red-500 rounded-[28px] font-black uppercase text-[10px] tracking-[0.3em] active:scale-95 transition-all">Terminate Session</button>
             </div>
          </div>
        </div>
      )}

      {/* Followers/Following List Overlay */}
      {activeList && (
        <div className="fixed inset-0 z-[350] bg-black animate-in slide-in-from-bottom duration-300 flex flex-col p-8">
          <div className="flex items-center justify-between mb-8 mt-4">
            <h3 className="text-white font-black text-2xl tracking-tighter italic uppercase">{activeList}</h3>
            <button onClick={() => setActiveList(null)} className="text-white/30 font-black uppercase text-[10px] tracking-[0.3em]">Close</button>
          </div>
          <div className="space-y-4 overflow-y-auto hide-scrollbar">
            {(activeList === 'followers' ? user.followers : user.following).map((person, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-3xl">
                <div className="flex items-center space-x-4">
                  <img src={person.avatar} className="w-12 h-12 rounded-2xl object-cover" alt={person.name} />
                  <div>
                    <p className="text-white font-black text-sm">{person.name}</p>
                    <p className="text-white/30 text-[10px]">@{person.handle}</p>
                  </div>
                </div>
                {activeList === 'followers' && (
                  <button className="px-5 py-2 bg-red-600/10 text-red-500 rounded-xl text-[9px] font-black uppercase tracking-widest border border-red-500/20 active:scale-90 transition-all">Remove</button>
                )}
              </div>
            ))}
            {(activeList === 'followers' ? user.followers : user.following).length === 0 && (
              <p className="text-white/20 text-center py-10 font-black uppercase text-[10px] tracking-widest">Void of connections</p>
            )}
          </div>
        </div>
      )}

      {/* Profile Main Body */}
      <div className="px-8 pt-20 pb-12 flex flex-col items-center text-center">
        <div className="relative mb-10 cursor-pointer group active:scale-95 transition-all" onClick={() => setIsAvatarZoomed(true)}>
          <div className="w-36 h-36 rounded-[52px] border-4 border-white/10 p-2 bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-700 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            <img src={user.avatar} className="w-full h-full rounded-[44px] object-cover border-4 border-black" alt={user.name} />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-blue-600 w-12 h-12 rounded-[20px] flex items-center justify-center border-4 border-black shadow-2xl">
             <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          </div>
        </div>
        
        <h2 className="text-4xl font-black text-white tracking-tighter mb-2 italic uppercase">{user.name}</h2>
        <p className="text-blue-500 font-black text-[12px] uppercase tracking-[0.5em] mb-8">@{user.username}</p>
        
        <p className="text-white/60 text-sm max-w-[300px] leading-relaxed mb-10 font-medium">
          {user.bio}
        </p>

        <div className="flex items-center justify-center space-x-4 mb-14">
          <button onClick={() => setIsEditing(true)} className="px-12 py-4 bg-white text-black rounded-[28px] text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl active:scale-95 transition-all">
            Edit Intel
          </button>
          <button onClick={() => setIsSettingsOpen(true)} className="p-4 bg-white/5 border border-white/10 rounded-[28px] text-white active:scale-90 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-5 w-full max-w-sm mb-16">
          <div className="bg-zinc-900/40 border border-white/5 rounded-[36px] p-6 flex flex-col items-center shadow-2xl">
            <div className="flex items-center space-x-1 text-white font-black text-3xl tracking-tighter">
              <span>{user.stats.streakPoints}</span>
              <span className="text-orange-500 animate-pulse"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"><path d="M12.395 2.553a1 1 0 00-1.45-.385c.345.23.614.558.822.88.214.33.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.334-.398-1.818a1 1 0 00-1.814-.57c-.452.605-.712 1.258-.838 1.94-.144.782-.023 1.637.382 2.448a5.244 5.244 0 002.396 2.45c.196.1.411.164.63.19.043.1.085.2.13.298a5.111 5.111 0 003.743 2.72c.16.033.324.049.488.049a4.88 4.88 0 003.111-1.125 5.137 5.137 0 001.32-1.92 5.14 5.14 0 00.32-3.11c-.02-.16-.036-.324-.049-.488a5.01 5.01 0 00-2.72-3.743c-.098-.045-.198-.087-.299-.13.026-.219.09-.434.19-.63a5.244 5.244 0 00-2.45-2.396c-.811-.405-1.666-.526-2.448-.382a1.41 1.41 0 00-1.076.814z"/></svg></span>
            </div>
            <span className="text-white/20 text-[10px] font-black uppercase tracking-widest mt-2">Streak</span>
          </div>
          <div className="bg-zinc-900/40 border border-white/5 rounded-[36px] p-6 flex flex-col items-center shadow-2xl cursor-pointer active:scale-95 transition-all" onClick={() => setActiveList('followers')}>
            <span className="text-white font-black text-3xl tracking-tighter">{user.followers.length}</span>
            <span className="text-white/20 text-[10px] font-black uppercase tracking-widest mt-2">Followers</span>
          </div>
          <div className="bg-zinc-900/40 border border-white/5 rounded-[36px] p-6 flex flex-col items-center shadow-2xl cursor-pointer active:scale-95 transition-all" onClick={() => setActiveList('following')}>
            <span className="text-white font-black text-3xl tracking-tighter">{user.following.length}</span>
            <span className="text-white/20 text-[10px] font-black uppercase tracking-widest mt-2">Following</span>
          </div>
        </div>
      </div>

      <div className="px-8 pb-10">
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="flex flex-col text-left">
            <h3 className="text-white font-black text-lg uppercase tracking-tight italic">Records</h3>
            <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Solved archives</span>
          </div>
          <button onClick={() => setIsViewingHistory(true)} className="p-3 bg-blue-600/10 text-blue-500 text-[10px] font-black uppercase tracking-widest rounded-2xl px-6 border border-blue-500/20 active:scale-95 transition-all">
            History
          </button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {solvedHistory.map((item) => (
            <div key={item.id} className="aspect-square rounded-[28px] overflow-hidden bg-white/5 border border-white/10 group active:scale-95 transition-all cursor-pointer">
              <img src={item.img} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="solved" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
