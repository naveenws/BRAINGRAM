import React, { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const ProfileScreen: React.FC = () => {
  const { user, profile, signOut, updateProfileDetails, uploadPhoto } = useAuth();
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState(profile?.username || '');
  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = async () => {
    await updateProfileDetails({ displayName, username });
    setEditing(false);
  };

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      await uploadPhoto(file);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(91,108,255,0.25),_transparent_45%),#060814] px-5 py-8 text-white">
      <div className="mx-auto max-w-5xl rounded-[36px] border border-white/10 bg-[#0D1328]/90 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => fileInputRef.current?.click()} className="group relative h-24 w-24 overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#5B6CFF] to-[#7C4DFF]">
              {profile?.photoURL ? <img src={profile.photoURL} alt="avatar" className="h-full w-full object-cover" /> : <span className="text-3xl font-black">{profile?.displayName?.[0] || 'B'}</span>}
              <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-xs font-semibold opacity-0 transition group-hover:opacity-100">Upload</span>
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#B3B7D0]">Profile</p>
              <h2 className="text-2xl font-semibold">{profile?.displayName || user?.displayName || 'BrainGram Learner'}</h2>
              <p className="mt-1 text-sm text-[#8da0ff]">@{profile?.username || 'learner'}</p>
            </div>
          </div>
          <button onClick={() => { void signOut(); }} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white">Logout</button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Account details</h3>
              <button onClick={() => setEditing((value) => !value)} className="text-sm text-[#8da0ff]">{editing ? 'Cancel' : 'Edit'}</button>
            </div>
            <div className="space-y-3 text-sm text-[#B3B7D0]">
              <label className="block">
                <span className="mb-2 block">Display name</span>
                <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} disabled={!editing} className="w-full rounded-2xl border border-white/10 bg-[#060814] px-4 py-3 text-white disabled:opacity-70" />
              </label>
              <label className="block">
                <span className="mb-2 block">Username</span>
                <input value={username} onChange={(e) => setUsername(e.target.value)} disabled={!editing} className="w-full rounded-2xl border border-white/10 bg-[#060814] px-4 py-3 text-white disabled:opacity-70" />
              </label>
              <label className="block">
                <span className="mb-2 block">Email</span>
                <input value={profile?.email || user?.email || ''} disabled className="w-full rounded-2xl border border-white/10 bg-[#060814] px-4 py-3 text-white disabled:opacity-70" />
              </label>
              {editing && <button onClick={handleSave} className="rounded-2xl bg-gradient-to-r from-[#5B6CFF] to-[#00D4AA] px-4 py-3 font-semibold text-white">Save changes</button>}
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-[#5B6CFF]/20 to-[#00D4AA]/10 p-5">
            <h3 className="text-lg font-semibold">Progress</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { label: 'Level', value: profile?.level || 1 },
                { label: 'XP', value: profile?.xp || 0 },
                { label: 'Coins', value: profile?.coins || 120 },
                { label: 'Streak', value: profile?.streak || 0 }
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-[#060814]/60 p-4">
                  <p className="text-sm text-[#B3B7D0]">{item.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
