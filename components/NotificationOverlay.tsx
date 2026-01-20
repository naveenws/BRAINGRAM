
import React from 'react';

interface NotificationOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const NotificationOverlay: React.FC<NotificationOverlayProps> = ({ isOpen, onClose }) => {
  const notifications = [
    {
      id: 99,
      type: 'streak_reminder',
      user: 'Streak Keeper',
      avatar: 'https://picsum.photos/seed/fire/100',
      content: 'Dont lose your 12pt streak! Solve a Genius puzzle today to earn +30 XP.',
      time: 'Just Now',
      unread: true,
      priority: true
    },
    {
      id: 1,
      type: 'like',
      user: 'Sarah Baker',
      avatar: 'https://ui-avatars.com/api/?name=Sarah+Baker&background=random',
      content: 'liked your Math puzzle.',
      time: '2m ago',
      unread: true
    },
    {
      id: 2,
      type: 'follow',
      user: 'Alex H',
      avatar: 'https://ui-avatars.com/api/?name=Alex+H&background=random',
      content: 'started following you.',
      time: '15m ago',
      unread: true
    },
    {
      id: 3,
      type: 'system',
      user: 'BrainGram',
      avatar: 'https://picsum.photos/seed/system/100',
      content: 'New Genius level challenge is available in Space category!',
      time: '1h ago',
      unread: false
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[130] bg-black animate-in fade-in slide-in-from-top duration-300 flex flex-col">
      {/* Header */}
      <div className="px-6 h-20 flex items-center justify-between border-b border-white/5 bg-zinc-950/50 backdrop-blur-3xl">
        <div className="flex items-center space-x-4">
          <button onClick={onClose} className="p-2 -ml-2 text-white/60 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="flex flex-col">
            <h2 className="text-white font-black text-lg tracking-tight">Activity</h2>
            <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">Stay Sharp</span>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2 hide-scrollbar pb-24">
        {notifications.map((notif) => (
          <div 
            key={notif.id} 
            className={`flex items-start p-4 rounded-[24px] transition-all cursor-pointer border ${notif.unread ? 'bg-white/[0.05] border-white/10' : 'bg-transparent border-transparent'} ${notif.type === 'streak_reminder' ? 'ring-2 ring-orange-500/20 bg-orange-500/5' : ''}`}
          >
            <div className="relative shrink-0 mr-4">
              <div className={`w-12 h-12 rounded-2xl overflow-hidden border ${notif.type === 'streak_reminder' ? 'border-orange-500/50' : 'border-white/10'}`}>
                <img src={notif.avatar} className="w-full h-full object-cover" alt={notif.user} />
              </div>
              {notif.unread && (
                <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-black ${notif.type === 'streak_reminder' ? 'bg-orange-500' : 'bg-blue-500'}`}></div>
              )}
            </div>
            
            <div className="flex-1 min-w-0 py-1">
              <p className="text-white/80 text-sm leading-snug">
                <span className={`font-black ${notif.type === 'streak_reminder' ? 'text-orange-500' : 'text-white'}`}>{notif.user}</span> {notif.content}
              </p>
              <span className="text-white/20 text-[10px] font-bold uppercase tracking-wider mt-1 inline-block">
                {notif.time}
              </span>
            </div>

            {notif.type === 'streak_reminder' && (
              <div className="ml-2 w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.334-.398-1.818a1 1 0 00-1.814-.57c-.452.605-.712 1.258-.838 1.94-.144.782-.023 1.637.382 2.448a5.244 5.244 0 002.396 2.45c.196.1.411.164.63.19.043.1.085.2.13.298a5.111 5.111 0 003.743 2.72c.16.033.324.049.488.049a4.88 4.88 0 003.111-1.125 5.137 5.137 0 001.32-1.92 5.14 5.14 0 00.32-3.11c-.02-.16-.036-.324-.049-.488a5.01 5.01 0 00-2.72-3.743c-.098-.045-.198-.087-.299-.13.026-.219.09-.434.19-.63a5.244 5.244 0 00-2.45-2.396c-.811-.405-1.666-.526-2.448-.382a1.41 1.41 0 00-1.076.814z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationOverlay;
