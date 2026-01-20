
import React, { useState, useRef, useEffect } from 'react';

interface ChatOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  history: Record<string, any[]>;
  onSendMessage: (friend: string, message: any) => void;
}

const ChatOverlay: React.FC<ChatOverlayProps> = ({ isOpen, onClose, history, onSendMessage }) => {
  const [selectedFriend, setSelectedFriend] = useState<any | null>(null);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const friends = [
    { name: 'Sarah Baker', lastActive: '2m ago', avatar: 'https://ui-avatars.com/api/?name=Sarah+Baker&background=random', online: true },
    { name: 'Alex H', lastActive: '15m ago', avatar: 'https://ui-avatars.com/api/?name=Alex+H&background=random', online: true },
    { name: 'Professor P', lastActive: '1h ago', avatar: 'https://ui-avatars.com/api/?name=Professor+P&background=random', online: false },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (selectedFriend) {
      scrollToBottom();
    }
  }, [history, selectedFriend]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !selectedFriend) return;

    const newMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    onSendMessage(selectedFriend.name, newMessage);
    setInputValue('');
  };

  if (!isOpen) return null;

  if (selectedFriend) {
    const messages = history[selectedFriend.name] || [];
    return (
      <div className="fixed inset-0 z-[200] bg-black animate-in fade-in slide-in-from-right duration-300 flex flex-col">
        {/* Header */}
        <div className="px-6 h-20 flex items-center justify-between border-b border-white/10 bg-zinc-950/80 backdrop-blur-3xl shrink-0">
          <div className="flex items-center space-x-4">
            <button onClick={() => setSelectedFriend(null)} className="p-2 -ml-2 text-white/60 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex items-center space-x-3">
              <img src={selectedFriend.avatar} className="w-10 h-10 rounded-xl border border-white/20" alt={selectedFriend.name} />
              <div className="flex flex-col">
                <h2 className="text-white font-black text-sm tracking-tight">{selectedFriend.name}</h2>
                <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">{selectedFriend.online ? 'Active Now' : selectedFriend.lastActive}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 hide-scrollbar bg-black">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-[24px] text-sm ${msg.sender === 'me' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-zinc-900 text-white/95 border border-white/10 rounded-tl-none'}`}>
                {msg.text}
              </div>
              <span className="text-[8px] font-bold text-white/30 uppercase tracking-widest mt-1.5 px-2">{msg.time}</span>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area - Position fixed at bottom with enough padding for mobile safe areas */}
        <div className="px-6 pt-4 pb-12 bg-zinc-950 border-t border-white/10 shrink-0">
          <form onSubmit={handleSend} className="flex items-center space-x-3">
            <input 
              type="text" 
              value={inputValue} 
              onChange={(e) => setInputValue(e.target.value)} 
              placeholder="Type a message..." 
              className="flex-1 bg-zinc-900 border border-white/10 rounded-2xl py-4 px-5 text-white text-sm focus:outline-none focus:border-blue-500/50" 
            />
            <button 
              type="submit" 
              disabled={!inputValue.trim()} 
              className="px-6 py-4 bg-white text-black rounded-2xl shadow-lg active:scale-95 disabled:opacity-50 transition-all font-black text-[10px] uppercase tracking-widest"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[200] bg-black animate-in fade-in slide-in-from-right duration-300 flex flex-col overflow-hidden">
      <div className="px-6 h-20 flex items-center justify-between border-b border-white/10 bg-zinc-950/80 backdrop-blur-3xl">
        <div className="flex items-center space-x-4">
          <button onClick={onClose} className="p-2 -ml-2 text-white/60 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex flex-col">
            <h2 className="text-white font-black text-lg tracking-tight">Intelligence Hub</h2>
            <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">Connect with Minds</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 hide-scrollbar">
        {friends.map((friend, idx) => {
          const lastMsg = (history[friend.name] || []).slice(-1)[0];
          return (
            <div key={idx} onClick={() => setSelectedFriend(friend)} className="group flex items-center p-4 bg-white/[0.03] border border-white/10 rounded-[28px] hover:bg-white/[0.07] transition-all cursor-pointer active:scale-[0.98]">
              <img src={friend.avatar} className="w-14 h-14 rounded-2xl mr-4 border border-white/10 shrink-0" alt={friend.name} />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <span className="text-white font-black text-sm tracking-tight">{friend.name}</span>
                  <span className="text-white/20 text-[9px] font-bold">{friend.lastActive}</span>
                </div>
                <p className="text-white/40 text-xs truncate pr-4">{lastMsg ? lastMsg.text : 'No messages yet'}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChatOverlay;
