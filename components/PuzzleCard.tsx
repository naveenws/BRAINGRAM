
import React, { useState } from 'react';
import { Puzzle, Category, Difficulty } from '../types';

interface PuzzleCardProps {
  puzzle: Puzzle;
  onFinish?: (solved: boolean, difficulty: Difficulty) => void;
  onShare?: (friendName: string, puzzle: Puzzle) => void;
  onNext?: () => void;
  isFollowing?: boolean;
  onFollow?: (person: { name: string, handle: string, avatar: string }) => void;
}

const PuzzleCard: React.FC<PuzzleCardProps> = ({ puzzle, onFinish, onShare, onNext, isFollowing, onFollow }) => {
  const [showAnswer, setShowAnswer] = useState(false);
  const [liked, setLiked] = useState(false);
  const [wrongOptions, setWrongOptions] = useState<string[]>([]);
  const [correctOption, setCorrectOption] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [isWrongAttempt, setIsWrongAttempt] = useState(false);
  const [isShareSheetOpen, setIsShareSheetOpen] = useState(false);
  const [isCommentSheetOpen, setIsCommentSheetOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [solvedCorrectly, setSolvedCorrectly] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  
  const [selectedFriends, setSelectedFriends] = useState<string[]>([]);
  const [isSending, setIsSending] = useState(false);
  
  const [comments, setComments] = useState([
    { id: 1, user: 'SarahBaker', avatar: 'https://ui-avatars.com/api/?name=SB', text: 'Brilliant logic here!', likes: 12 },
    { id: 2, user: 'Alex_H', avatar: 'https://ui-avatars.com/api/?name=AH', text: 'Tough but fair.', likes: 5 },
  ]);
  const [newComment, setNewComment] = useState('');

  const friends = [
    { name: 'Sarah Baker', username: 'sarah_b', avatar: 'https://ui-avatars.com/api/?name=Sarah+Baker' },
    { name: 'Alex H', username: 'alex_h', avatar: 'https://ui-avatars.com/api/?name=Alex+H' },
    { name: 'Professor P', username: 'prof_p', avatar: 'https://ui-avatars.com/api/?name=Professor+P' },
  ];

  const triggerFinish = (correct: boolean) => {
    setSolvedCorrectly(correct);
    setIsFinished(true);
    if (onFinish) onFinish(correct, puzzle.difficulty);
  };

  const handleOptionSelect = (option: string) => {
    if (showAnswer || isFinished || wrongOptions.includes(option) || attempts >= 2) return;
    
    if (option === puzzle.answer) {
      setCorrectOption(option);
      setIsWrongAttempt(false);
      setTimeout(() => { setShowAnswer(true); triggerFinish(true); }, 800);
    } else {
      setAttempts(prev => prev + 1);
      setIsWrongAttempt(true);
      setWrongOptions(prev => [...prev, option]);
      if (attempts + 1 >= 2) {
        setCorrectOption(puzzle.answer);
        setTimeout(() => { setShowAnswer(true); triggerFinish(false); }, 1000);
      } else {
        setTimeout(() => setIsWrongAttempt(false), 600);
      }
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (showAnswer || isFinished || attempts >= 2) return;
    if (textInput.trim().toLowerCase() === puzzle.answer.toLowerCase()) {
      setSolvedCorrectly(true);
      setShowAnswer(true); triggerFinish(true);
    } else {
      setAttempts(prev => prev + 1);
      setIsWrongAttempt(true);
      if (attempts + 1 >= 2) {
        setTimeout(() => { setShowAnswer(true); triggerFinish(false); }, 600);
      } else {
        setTimeout(() => setIsWrongAttempt(false), 600);
      }
    }
  };

  const handleBatchShare = async () => {
    if (selectedFriends.length === 0) return;
    setIsSending(true);
    
    await new Promise(resolve => setTimeout(resolve, 800));
    
    selectedFriends.forEach(friendName => {
      if (onShare) {
        onShare(friendName, puzzle);
      }
    });
    
    setIsSending(false);
    setSelectedFriends([]);
    setIsShareSheetOpen(false);
  };

  const handleFollowAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFollow?.({ 
      name: puzzle.author, 
      handle: puzzle.author.toLowerCase().replace(' ', '_'), 
      avatar: puzzle.authorAvatar 
    });
  };

  return (
    <div className="relative w-full h-full bg-black flex flex-col overflow-hidden">
      {/* Background with darker overlay */}
      <div className="absolute inset-0 z-0">
        <img src={puzzle.imageUrl} className={`w-full h-full object-cover opacity-25 transition-all duration-1000 ${isFinished ? 'blur-3xl opacity-5' : ''}`} alt="bg" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black" />
      </div>

      <div className="relative z-10 w-full h-full flex flex-col px-6 pt-24 pb-32">
        <div className="flex justify-between items-center shrink-0">
          <span className="px-5 py-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
            {puzzle.category}
          </span>
          <span className="px-5 py-2 rounded-xl bg-white/5 text-white/40 border border-white/10 text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
            {puzzle.difficulty}
          </span>
        </div>

        {/* Center Content - Added extra bottom padding to ensure no overlap with fixed author section */}
        <div className={`flex-1 flex flex-col items-center justify-center transition-all duration-700 pb-16 ${showAnswer ? 'scale-90 opacity-0 -translate-y-10' : 'scale-100 opacity-100'}`}>
          <div className={`w-full max-w-sm bg-zinc-950/40 backdrop-blur-2xl border ${isWrongAttempt ? 'border-red-500/50' : 'border-white/10'} p-10 rounded-[48px] shadow-2xl transition-all duration-300`}>
            <h2 className="text-white text-xl font-black leading-tight mb-10 text-center tracking-tight drop-shadow-lg">{puzzle.question}</h2>
            
            {puzzle.type === 'MULTIPLE_CHOICE' ? (
              <div className="grid grid-cols-1 gap-3.5 w-full">
                {puzzle.options?.map((opt, idx) => {
                  const isCorrect = correctOption === opt;
                  const isWrong = wrongOptions.includes(opt);
                  
                  return (
                    <button 
                      key={idx} 
                      onClick={() => handleOptionSelect(opt)} 
                      className={`w-full p-5 rounded-2xl border text-sm font-bold transition-all duration-300 ${
                        isCorrect ? 'bg-green-500/20 border-green-500 text-green-400' : 
                        isWrong ? 'bg-red-500/20 border-red-500/50 text-red-500/60' : 
                        'bg-white/5 border-white/10 text-white/80 active:bg-white/20'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            ) : (
              <form onSubmit={handleTextSubmit} className="w-full space-y-4">
                <input type="text" placeholder="Your solution..." value={textInput} onChange={(e) => setTextInput(e.target.value)} className="w-full p-5 rounded-2xl bg-white/10 border border-white/10 text-white font-black text-center focus:outline-none focus:border-blue-500 transition-all" />
                <button type="submit" className="w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest bg-white text-black active:scale-95 transition-all">Verify</button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* FIXED Author Section - Absolutely positioned to prevent shifting */}
      <div className="absolute left-6 bottom-8 z-20 flex items-center space-x-4">
        <div className="w-12 h-12 rounded-2xl border-2 border-white/20 bg-white/10 flex items-center justify-center text-white font-black overflow-hidden shadow-xl">
           <img src={puzzle.authorAvatar} className="w-full h-full object-cover" alt="ava" />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center space-x-3 mb-0.5">
            <span className="text-white font-black text-lg tracking-tight drop-shadow-lg whitespace-nowrap">{puzzle.author}</span>
            <button 
              onClick={handleFollowAction}
              className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all active:scale-90 ${
                isFollowing 
                  ? 'bg-transparent border border-white/30 text-white/50' 
                  : 'bg-zinc-200 text-black shadow-lg border border-transparent'
              }`}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
          <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em]">Neural Curator</span>
        </div>
      </div>

      {/* Sidebar - Interactions */}
      <div className="absolute right-5 bottom-24 z-20 flex flex-col items-center space-y-6">
        <div className="flex flex-col items-center group">
          <button onClick={() => setLiked(!liked)} className={`p-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-2xl transition-all active:scale-50 ${liked ? 'text-red-500 border-red-500/40 bg-red-500/5' : 'text-white'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={liked ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </button>
          <span className="text-white/40 text-[11px] font-black mt-2 tracking-tighter">{liked ? puzzle.likes + 1 : puzzle.likes}</span>
        </div>

        <div className="flex flex-col items-center group">
          <button onClick={() => setIsShareSheetOpen(true)} className="p-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-2xl text-white active:scale-75 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
          </button>
          <span className="text-white/40 text-[11px] font-black mt-2 tracking-tighter">{puzzle.shares}</span>
        </div>

        <div className="flex flex-col items-center group">
          <button onClick={() => setIsCommentSheetOpen(true)} className="p-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-2xl text-white active:scale-75 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
          </button>
          <span className="text-white/40 text-[11px] font-black mt-2 tracking-tighter">{comments.length}</span>
        </div>
      </div>

      {/* Answer Overlay */}
      {showAnswer && (
        <div className="absolute inset-0 z-[150] flex items-center justify-center p-6 bg-black/90 backdrop-blur-3xl animate-in zoom-in fade-in duration-500">
          <div className="bg-white rounded-[56px] p-12 w-full max-w-xs text-center shadow-2xl border border-white/20">
            <div className={`w-20 h-20 rounded-[32px] mx-auto mb-8 flex items-center justify-center shadow-2xl ${solvedCorrectly ? 'bg-green-500 rotate-3' : 'bg-red-500 -rotate-3'} text-white`}>
              {solvedCorrectly ? <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M5 13l4 4L19 7" strokeWidth={4}/></svg> : <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M6 18L18 6M6 6l12 12" strokeWidth={4}/></svg>}
            </div>
            <h3 className={`text-3xl font-black mb-2 italic uppercase tracking-tighter ${solvedCorrectly ? 'text-green-600' : 'text-red-600'}`}>{solvedCorrectly ? 'Solved!' : 'Failed'}</h3>
            <div className="bg-gray-100 rounded-2xl p-4 mb-6 border border-gray-200">
              <p className="text-gray-400 text-[9px] font-black uppercase tracking-[0.2em] mb-1">Answer</p>
              <p className="text-black font-black text-xl">{puzzle.answer}</p>
            </div>
            <button onClick={() => { setShowAnswer(false); onNext?.(); }} className="w-full py-5 bg-black text-white rounded-[24px] font-black uppercase text-[10px] tracking-[0.4em] active:scale-95 transition-all shadow-xl">Continue</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PuzzleCard;
