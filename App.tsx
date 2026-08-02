
import React, { useState, useEffect, useRef } from 'react';
import TopBar from './components/TopBar';
import BottomNav from './components/BottomNav';
import PuzzleCard from './components/PuzzleCard';
import UploadModal from './components/UploadModal';
import ChatOverlay from './components/ChatOverlay';
import NotificationOverlay from './components/NotificationOverlay';
import SearchPage from './components/SearchPage';
import AuthScreen from './src/components/AuthScreen';
import LoadingScreen from './src/components/LoadingScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import { useAuth } from './src/context/AuthContext';
import { fetchNewPuzzles } from './services/geminiService';
import { Puzzle, Difficulty, UserStats } from './types';

const App: React.FC = () => {
  const { user, loading } = useAuth();
  const [puzzles, setPuzzles] = useState<Puzzle[]>([]);
  const [isFeedLoading, setIsFeedLoading] = useState(true);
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
        return { ...prev, following: prev.following.filter(f => f.name !== person.name) };
      }
      return { ...prev, following: [...prev.following, person] };
    });
  };

  const loadPuzzles = async () => {
    setIsFeedLoading(true);
    const newPuzzles = await fetchNewPuzzles(5);
    setPuzzles(prev => {
      const existingIds = new Set(prev.map(p => p.id));
      const filteredNew = newPuzzles.filter(p => !existingIds.has(p.id));
      return [...prev, ...filteredNew];
    });
    setIsFeedLoading(false);
  };

  useEffect(() => { void loadPuzzles(); }, []);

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

    if (target.scrollHeight - target.scrollTop <= target.clientHeight + 100 && !isFeedLoading) {
      void loadPuzzles();
    }
  };

  const handleHomeClick = () => {
    setIsChatVisible(false);
    setIsProfileVisible(false);
    setIsNotificationVisible(false);
    setIsSearchVisible(false);
    setIsTopBarVisible(true);
    if (feedRef.current) feedRef.current.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <AuthScreen />;
  }

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(91,108,255,0.25),_transparent_45%),#060814] font-sans">
      <div className="relative flex flex-1 flex-col overflow-hidden">
        {isProfileVisible ? (
          <ProfileScreen />
        ) : isSearchVisible ? (
          <SearchPage
            searchQuery={searchQuery}
            onSearch={setSearchQuery}
            following={userData.following}
            onFollow={handleFollow}
          />
        ) : (
          <div className="relative flex flex-1 flex-col overflow-hidden">
            <TopBar isVisible={isTopBarVisible} onNotificationClick={() => setIsNotificationVisible(true)} />

            <main
              ref={feedRef}
              className="hide-scrollbar flex-1 h-full w-full overflow-y-scroll bg-transparent snap-y snap-mandatory"
              onScroll={handleScroll}
            >
              {puzzles.map((puzzle) => (
                <div key={puzzle.id} className="relative h-full w-full snap-start snap-always overflow-hidden">
                  <PuzzleCard
                    puzzle={puzzle}
                    onFinish={handleFinishPuzzle}
                    onShare={(f, p) => setChatHistory(prev => ({ ...prev, [f]: [...(prev[f] || []), { id: Date.now(), text: `Solving: ${p.question}`, sender: 'me' }] }))}
                    onNext={() => scrollToNextPuzzle(puzzle.id)}
                    isFollowing={userData.following.some(f => f.name === puzzle.author)}
                    onFollow={handleFollow}
                  />
                </div>
              ))}
              {isFeedLoading && puzzles.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center bg-transparent">
                  <div className="mb-6 h-14 w-14 animate-spin rounded-full border-4 border-white/20 border-t-white" />
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 italic">Harmonizing Neurons...</p>
                </div>
              )}
            </main>
          </div>
        )}
      </div>

      <ChatOverlay isOpen={isChatVisible} onClose={() => setIsChatVisible(false)} history={chatHistory} onSendMessage={(f, m) => setChatHistory(prev => ({ ...prev, [f]: [...(prev[f] || []), m] }))} />
      <NotificationOverlay isOpen={isNotificationVisible} onClose={() => setIsNotificationVisible(false)} />

      <div className="z-[110] shrink-0 border-t border-white/10 bg-[#060814]/95 backdrop-blur-xl">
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
