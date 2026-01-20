
import React, { useState } from 'react';
import { Category, Difficulty, PuzzleType } from '../types';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (puzzle: any) => void;
}

const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onUpload }) => {
  const [puzzleType, setPuzzleType] = useState<PuzzleType>('FREE_TEXT');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [explanation, setExplanation] = useState('');
  const [category, setCategory] = useState<Category>('Math');
  const [difficulty, setDifficulty] = useState<Difficulty>('Easy');
  
  // State for multiple choice options
  const [options, setOptions] = useState(['', '', '', '']);

  if (!isOpen) return null;

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation: if Multiple Choice, ensure all options are filled
    if (puzzleType === 'MULTIPLE_CHOICE' && options.some(opt => !opt.trim())) {
      alert("Please fill in all 4 options for a Multiple Choice puzzle.");
      return;
    }

    // Ensure answer is one of the options if it's multiple choice
    let finalAnswer = answer;
    if (puzzleType === 'MULTIPLE_CHOICE' && !options.includes(answer)) {
      const exists = options.find(o => o.toLowerCase().trim() === answer.toLowerCase().trim());
      if (!exists) {
        alert("The 'Correct Answer' must exactly match one of your four options.");
        return;
      }
      finalAnswer = exists;
    }

    const newPuzzle = {
      id: Date.now().toString(),
      type: puzzleType,
      category,
      author: 'Creator_Me',
      authorAvatar: `https://ui-avatars.com/api/?name=Me&background=random&color=fff`,
      question,
      options: puzzleType === 'MULTIPLE_CHOICE' ? options : undefined,
      answer: finalAnswer,
      explanation,
      difficulty,
      imageUrl: `https://picsum.photos/seed/${Date.now()}/800/800`,
      likes: 0,
      shares: 0,
      commentsCount: 0,
      timePosted: 'Just Now'
    };

    onUpload(newPuzzle);
    onClose();
    // Reset form
    setQuestion('');
    setAnswer('');
    setExplanation('');
    setOptions(['', '', '', '']);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative w-full max-w-lg bg-zinc-900 border-t sm:border border-white/10 rounded-t-[40px] sm:rounded-[40px] overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.5)] animate-in slide-in-from-bottom duration-500 max-h-[95vh] flex flex-col">
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black/40 flex-shrink-0">
           <h3 className="text-white font-black uppercase tracking-widest text-[11px]">Create Challenge</h3>
           <button onClick={onClose} className="p-2 text-white/40 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
           </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-7 overflow-y-auto hide-scrollbar flex-1 pb-12">
          
          {/* Type Selector */}
          <div className="space-y-3">
            <label className="text-white/40 text-[9px] font-black uppercase tracking-widest ml-1">Format</label>
            <div className="flex p-1.5 bg-white/5 rounded-2xl border border-white/10">
              <button
                type="button"
                onClick={() => setPuzzleType('FREE_TEXT')}
                className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${puzzleType === 'FREE_TEXT' ? 'bg-white text-black shadow-lg' : 'text-white/40'}`}
              >
                Direct Answer
              </button>
              <button
                type="button"
                onClick={() => setPuzzleType('MULTIPLE_CHOICE')}
                className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${puzzleType === 'MULTIPLE_CHOICE' ? 'bg-white text-black shadow-lg' : 'text-white/40'}`}
              >
                Multiple Choice
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-white/40 text-[9px] font-black uppercase tracking-widest ml-1">The Question</label>
            <textarea
              required
              placeholder="E.g. What is the next number in the sequence: 2, 4, 8, ...?"
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white placeholder-white/20 focus:outline-none focus:border-blue-500 transition-all min-h-[100px] resize-none text-sm leading-relaxed"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
          </div>

          {puzzleType === 'MULTIPLE_CHOICE' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="text-white/40 text-[9px] font-black uppercase tracking-widest ml-1">Options</label>
              <div className="grid grid-cols-2 gap-4">
                {options.map((opt, idx) => (
                  <input
                    key={idx}
                    type="text"
                    required
                    placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                    className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-xs placeholder-white/20 focus:border-white/40 focus:outline-none transition-all"
                    value={opt}
                    onChange={(e) => handleOptionChange(idx, e.target.value)}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-white/40 text-[9px] font-black uppercase tracking-widest ml-1">Topic</label>
              <div className="relative">
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-xs focus:outline-none focus:border-blue-500 transition-all appearance-none"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                >
                  {['Math', 'Logic', 'Business', 'Words', 'Patterns', 'Space'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-white/40 text-[9px] font-black uppercase tracking-widest ml-1">Difficulty</label>
              <div className="relative">
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-xs focus:outline-none focus:border-blue-500 transition-all appearance-none"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                >
                  {['Easy', 'Medium', 'Hard', 'Genius'].map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-white/40 text-[9px] font-black uppercase tracking-widest ml-1">Correct Answer</label>
            <input
              required
              type="text"
              placeholder={puzzleType === 'MULTIPLE_CHOICE' ? "Must match one option exactly" : "The exact solution..."}
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white text-sm placeholder-white/20 focus:outline-none focus:border-blue-500 transition-all"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-white/40 text-[9px] font-black uppercase tracking-widest ml-1">Brief Explanation</label>
            <textarea
              required
              placeholder="Why is this the answer?"
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white placeholder-white/20 focus:outline-none focus:border-blue-500 transition-all min-h-[80px] resize-none text-xs leading-relaxed"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
            />
          </div>

          <div className="pt-4 pb-10">
            <button 
              type="submit"
              className="w-full bg-white text-black py-5 rounded-2xl font-black uppercase text-[11px] tracking-[0.3em] active:scale-95 transition-all shadow-xl hover:bg-gray-100"
            >
              Post Challenge
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;
