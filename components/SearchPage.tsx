
import React from 'react';

interface FriendSearchPageProps {
  searchQuery: string;
  onSearch: (query: string) => void;
  following: Array<{ name: string, handle: string, avatar: string }>;
  onFollow: (person: { name: string, handle: string, avatar: string }) => void;
}

const SearchPage: React.FC<FriendSearchPageProps> = ({ searchQuery, onSearch, following, onFollow }) => {
  const suggestedPeople = [
    { name: 'Dr. Riddle', handle: 'dr_riddle', avatar: 'https://ui-avatars.com/api/?name=DR&background=random', followers: '12k', bio: 'Solving the unsolvable.' },
    { name: 'Matrix Solver', handle: 'matrix_s', avatar: 'https://ui-avatars.com/api/?name=MS&background=random', followers: '8.4k', bio: 'Logic is the only truth.' },
    { name: 'Pattern Queen', handle: 'p_queen', avatar: 'https://ui-avatars.com/api/?name=PQ&background=random', followers: '15.2k', bio: 'Sequences in nature.' },
    { name: 'Aptitude King', handle: 'apt_king', avatar: 'https://ui-avatars.com/api/?name=AK&background=random', followers: '2.1k', bio: 'Competitive coding coach.' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-black animate-in fade-in duration-300 overflow-hidden">
      <div className="px-6 pt-10 pb-6">
        <h2 className="text-white font-black text-2xl uppercase italic tracking-tighter mb-6">Find Minds</h2>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            placeholder="Search by username or name..."
            className="w-full bg-zinc-900 border border-white/5 rounded-3xl py-5 pl-14 pr-6 text-white font-bold text-sm focus:outline-none focus:border-blue-500/50 transition-all placeholder:text-white/20"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-8 pb-32 hide-scrollbar">
        <div>
          <h3 className="text-white/20 text-[10px] font-black uppercase tracking-[0.4em] mb-6 ml-1">Suggested for you</h3>
          <div className="space-y-4">
            {suggestedPeople.map((person, idx) => {
              const isFollowing = following.some(f => f.handle === person.handle);
              return (
                <div key={idx} className="bg-zinc-900/50 border border-white/5 p-5 rounded-[32px] flex items-center justify-between group active:scale-[0.98] transition-all">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 rounded-2xl border border-white/10 overflow-hidden">
                      <img src={person.avatar} className="w-full h-full object-cover" alt="ava" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white font-black text-sm tracking-tight">{person.name}</span>
                      <span className="text-white/20 text-[10px] font-bold">@{person.handle}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => onFollow({ name: person.name, handle: person.handle, avatar: person.avatar })}
                    className={`px-6 py-2.5 rounded-2xl text-[9px] font-black uppercase tracking-widest active:scale-90 transition-all ${
                      isFollowing ? 'bg-zinc-800 text-white/60 border border-white/10' : 'bg-white text-black'
                    }`}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
