
import React, { useState, useEffect, useMemo, useRef } from 'react';
import TopBar from './components/TopBar';
import BottomNav from './components/BottomNav';
import PuzzleCard from './components/PuzzleCard';
import UploadModal from './components/UploadModal';
import ChatOverlay from './components/ChatOverlay';
import NotificationOverlay from './components/NotificationOverlay';
import ProfilePage from './components/ProfilePage';
import SearchPage from './components/SearchPage';
import { fetchNewPuzzles } from './services/geminiService';
import { Puzzle, Difficulty, Category, UserStats } from './types';

const App: React.FC = () => {
  const [puzzles, setPuzzles] = useState<Puzzle[]>([]);
  const [loading, setLoading] = useState(true);
  const [isChatVisible, setIsChatVisible] = useState(false);
  const [isNotificationVisible, setIsNotificationVisible] = useState(false);
  const [isProfileVisible, setIsProfileVisible] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isTopBarVisible, setIsTopBarVisible] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  const feedRef = useRef<HTMLDivElement>(null);
  const lastScrollTop = useRef(0);

  const [chatHistory, setChatHistory] = useState<Record<string, any[]>>({
    'Sarah Baker': [{ id: 1, text: "Hey! Did you solve that math riddle yet?", sender: 'them', time: '10:02 AM' }],
    'Alex H': [{ id: 3, text: "The business logic was tricky!", sender: 'them', time: '09:45 AM' }]
  });

  const [userData, setUserData] = useState({
    name: 'Brainiac Master',
    username: 'brain_master99',
    bio: 'Pushing cognitive boundaries one puzzle at a time. Logic is my love language. 🧠✨',
    avatar: 'https://picsum.photos/seed/me/200',
    stats: { streakPoints: 12, points: 12450, solvedCount: 86 } as UserStats,
    following: [
      { name: 'Sarah Baker', handle: 'sarah_b', avatar: 'https://ui-avatars.com/api/?name=Sarah+Baker' },
      { name: 'Professor P', handle: 'prof_p', avatar: 'https://ui-avatars.com/api/?name=Professor+P' }
    ],
    followers: [
      { name: 'Alex H', handle: 'alex_h', avatar: 'https://ui-avatars.com/api/?name=Alex+H' },
      { name: 'Logic Enthusiast', handle: 'logic_fan', avatar: 'https://ui-avatars.com/api/?name=Logic+Enthusiast' },
      { name: 'Puzzle Solver', handle: 'ps_pro', avatar: 'https://ui-avatars.com/api/?name=Puzzle+Solver' }
    ]
  });

  const handleFollow = (person: { name: string, handle: string, avatar: string }) => {
    setUserData(prev => {
      const isFollowing = prev.following.some(f => f.name === person.name);
      if (isFollowing) {
        return {
          ...prev,
          following: prev.following.filter(f => f.name !== person.name)
        };
      } else {
        return {
          ...prev,
          following: [...prev.following, person]
        };
      }
    });
  };

  const loadPuzzles = async () => {
    setLoading(true);
    const newPuzzles = await fetchNewPuzzles(5);
    setPuzzles(prev => {
      const existingIds = new Set(prev.map(p => p.id));
      const filteredNew = newPuzzles.filter(p => !existingIds.has(p.id));
      return [...prev, ...filteredNew];
    });
    setLoading(false);
  };

  useEffect(() => { loadPuzzles(); }, []);

  const handleFinishPuzzle = (solved: boolean, difficulty: Difficulty) => {
    const rewards: Record<Difficulty, number> = { 'Easy': 15, 'Medium': 20, 'Hard': 25, 'Genius': 30 };
    setUserData(prev => {
      const newStats = { ...prev.stats };
      if (solved) {
        newStats.points += rewards[difficulty];
        newStats.streakPoints += 1;
        newStats.solvedCount += 1;
      } else {
        newStats.streakPoints = Math.max(0, newStats.streakPoints - 5);
      }
      return { ...prev, stats: newStats };
    });
  };

  const scrollToNextPuzzle = (currentId: string) => {
    const currentIndex = puzzles.findIndex(p => p.id === currentId);
    if (currentIndex < puzzles.length - 1 && feedRef.current) {
      const nextElement = feedRef.current.children[currentIndex];
      const nextSibling = nextElement?.nextElementSibling;
      nextSibling?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const st = target.scrollTop;

    if (st > lastScrollTop.current && st > 100) {
      setIsTopBarVisible(false);
    } else if (st < lastScrollTop.current) {
      setIsTopBarVisible(true);
    }
    lastScrollTop.current = st <= 0 ? 0 : st;

    if (target.scrollHeight - target.scrollTop <= target.clientHeight + 100 && !loading) {
      loadPuzzles();
    }
  };

  const handleHomeClick = () => {
    setIsChatVisible(false); setIsProfileVisible(false); setIsNotificationVisible(false); setIsSearchVisible(false);
    setIsTopBarVisible(true);
    if (feedRef.current) feedRef.current.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 bg-black flex flex-col font-sans overflow-hidden">
      <div className="flex-1 relative overflow-hidden flex flex-col">
        {isProfileVisible ? (
          <ProfilePage user={userData} onUpdateUser={(u) => setUserData(prev => ({...prev, ...u}))} />
        ) : isSearchVisible ? (
          <SearchPage 
            searchQuery={searchQuery} 
            onSearch={setSearchQuery} 
            following={userData.following}
            onFollow={handleFollow}
          />
        ) : (
          <div className="flex-1 flex flex-col relative overflow-hidden">
            <TopBar 
              isVisible={isTopBarVisible} 
              onNotificationClick={() => setIsNotificationVisible(true)} 
            />

            <main 
              ref={feedRef}
              className="flex-1 h-full w-full overflow-y-scroll snap-y snap-mandatory hide-scrollbar bg-black"
              onScroll={handleScroll}
            >
              {puzzles.map((puzzle) => (
                <div key={puzzle.id} className="h-full w-full snap-start snap-always relative overflow-hidden">
                  <PuzzleCard 
                    puzzle={puzzle} 
                    onFinish={handleFinishPuzzle} 
                    onShare={(f, p) => setChatHistory(prev => ({ ...prev, [f]: [...(prev[f] || []), {id: Date.now(), text: `Solving: ${p.question}`, sender: 'me'}] }))} 
                    onNext={() => scrollToNextPuzzle(puzzle.id)} 
                    isFollowing={userData.following.some(f => f.name === puzzle.author)}
                    onFollow={handleFollow}
                  />
                </div>
              ))}
              {loading && puzzles.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center bg-black">
                  <div className="w-14 h-14 border-4 border-white/20 border-t-white rounded-full animate-spin mb-6" />
                  <p className="text-white/40 font-black text-[10px] uppercase tracking-[0.4em] italic">Harmonizing Neurons...</p>
                </div>
              )}
            </main>
          </div>
        )}
      </div>

      <ChatOverlay isOpen={isChatVisible} onClose={() => setIsChatVisible(false)} history={chatHistory} onSendMessage={(f, m) => setChatHistory(prev => ({ ...prev, [f]: [...(prev[f] || []), m] }))} />
      <NotificationOverlay isOpen={isNotificationVisible} onClose={() => setIsNotificationVisible(false)} />

      <div className="shrink-0 bg-black z-[110]">
        <BottomNav 
          onHomeClick={handleHomeClick} 
          onUploadClick={() => setIsUploadModalOpen(true)} 
          onSearchClick={() => { setIsSearchVisible(!isSearchVisible); setIsProfileVisible(false); setIsChatVisible(false); }}
          onChatClick={() => { setIsChatVisible(!isChatVisible); setIsProfileVisible(false); setIsSearchVisible(false); }} 
          onProfileClick={() => { setIsProfileVisible(!isProfileVisible); setIsChatVisible(false); setIsSearchVisible(false); }} 
          isChatActive={isChatVisible} 
          isProfileActive={isProfileVisible} 
          isSearchActive={isSearchVisible}
          isHomeActive={!isChatVisible && !isProfileVisible && !isSearchVisible} 
        />
      </div>

      <UploadModal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} onUpload={(p) => setPuzzles(prev => [p, ...prev])} />

      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        main { scroll-snap-type: y mandatory; -webkit-overflow-scrolling: touch; }
        .snap-always { scroll-snap-stop: always; }
      `}</style>
    </div>
  );
};

export default App;
