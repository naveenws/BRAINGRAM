import React, { useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { isStrongPassword, isValidEmail } from '../utils/validation';

type AuthMode = 'login' | 'signup' | 'forgot' | 'phone';

const AuthScreen: React.FC = () => {
  const { signIn, signUp, forgotPassword, signInWithGoogleProvider, sendPhoneCode, authError, setAuthError } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const isEmailValid = useMemo(() => isValidEmail(email), [email]);
  const isPasswordStrong = useMemo(() => isStrongPassword(password), [password]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setMessage(null);
    setAuthError(null);
    try {
      if (mode === 'signup') {
        if (!isEmailValid) throw new Error('Please enter a valid email.');
        if (!isPasswordStrong) throw new Error('Use 8+ characters with upper case and a number.');
        await signUp(email, password, displayName || 'BrainGram Learner');
        setMessage('Account created. Check your inbox to confirm the email, then sign in.');
      } else if (mode === 'forgot') {
        if (!isEmailValid) throw new Error('Enter a valid email to reset your password.');
        await forgotPassword(email);
        setMessage('Password reset email sent.');
      } else if (mode === 'phone') {
        if (!phone) throw new Error('Please enter a phone number.');
        await sendPhoneCode(phone);
        setMessage('Verification code sent.');
      } else {
        if (!isEmailValid) throw new Error('Please enter a valid email.');
        await signIn(email, password);
        setMessage('Signed in successfully.');
      }
    } catch (error) {
      const message = (error as Error).message;
      const friendlyMessage = /email not confirmed|confirm/i.test(message)
        ? 'Please confirm your email first, then try signing in again.'
        : /rate limit|too many/i.test(message)
          ? 'Too many attempts. Please wait a moment and try again.'
          : message;
      setAuthError(friendlyMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(91,108,255,0.25),_transparent_45%),#060814] px-5 py-8 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 lg:flex-row lg:items-center">
        <section className="flex-1 rounded-[36px] border border-white/10 bg-white/10 p-8 shadow-[0_32px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <div className="mb-6 inline-flex rounded-full border border-[#5B6CFF]/30 bg-[#5B6CFF]/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8da0ff]">
            Premium Auth
          </div>
          <h1 className="text-4xl font-black tracking-tight">Welcome back to BrainGram</h1>
          <p className="mt-3 max-w-lg text-sm leading-7 text-[#B3B7D0]">
            Secure, refined access to your puzzle feed, profile, and next-level study streaks.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {['Instant access', 'Secure profile', 'Cross-device sync'].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-[#0F1530]/80 p-4 text-sm text-[#B3B7D0]">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="w-full max-w-md rounded-[36px] border border-white/10 bg-[#0D1328]/90 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#B3B7D0]">{mode === 'phone' ? 'Phone OTP' : mode === 'forgot' ? 'Reset Password' : mode === 'signup' ? 'Create account' : 'Sign in'}</p>
              <h2 className="text-2xl font-semibold">{mode === 'forgot' ? 'Recover access' : mode === 'signup' ? 'Start your streak' : 'Access your account'}</h2>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5B6CFF] to-[#00D4AA] text-xl font-black">B</div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {(mode === 'signup' || mode === 'login') && (
              <>
                {mode === 'signup' && (
                  <label className="block text-sm text-[#B3B7D0]">
                    <span className="mb-2 block">Display name</span>
                    <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" placeholder="Nova" />
                  </label>
                )}
                <label className="block text-sm text-[#B3B7D0]">
                  <span className="mb-2 block">Email</span>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" placeholder="you@braingram.com" />
                </label>
                {mode !== 'forgot' && (
                  <label className="block text-sm text-[#B3B7D0]">
                    <span className="mb-2 block">Password</span>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" placeholder="••••••••" />
                  </label>
                )}
              </>
            )}

            {mode === 'phone' && (
              <label className="block text-sm text-[#B3B7D0]">
                <span className="mb-2 block">Phone</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" placeholder="+1 555 123 4567" />
              </label>
            )}

            {mode === 'forgot' && (
              <label className="block text-sm text-[#B3B7D0]">
                <span className="mb-2 block">Email</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" placeholder="you@braingram.com" />
              </label>
            )}

            <button type="submit" disabled={loading} className="w-full rounded-2xl bg-gradient-to-r from-[#5B6CFF] to-[#7C4DFF] px-4 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-70">
              {loading ? 'Working…' : mode === 'forgot' ? 'Send reset email' : mode === 'signup' ? 'Create account' : mode === 'phone' ? 'Send OTP' : 'Continue'}
            </button>
          </form>

          {(authError || message) && <div className={`mt-4 rounded-2xl px-4 py-3 text-sm ${authError ? 'bg-[#FF5A5A]/15 text-[#FF8D8D]' : 'bg-[#00D4AA]/15 text-[#7FF0C7]'}`}>{authError || message}</div>}

          <div className="mt-6 flex flex-wrap gap-2 text-sm text-[#B3B7D0]">
            <button className="rounded-full border border-white/10 px-3 py-2" onClick={() => { setMode('login'); setAuthError(null); }}>
              Sign in
            </button>
            <button className="rounded-full border border-white/10 px-3 py-2" onClick={() => { setMode('signup'); setAuthError(null); }}>
              New account
            </button>
            <button className="rounded-full border border-white/10 px-3 py-2" onClick={() => { setMode('forgot'); setAuthError(null); }}>
              Forgot password
            </button>
            <button className="rounded-full border border-white/10 px-3 py-2" onClick={() => { setMode('phone'); setAuthError(null); }}>
              Phone OTP
            </button>
          </div>

          <div className="mt-6">
            <button onClick={() => { void signInWithGoogleProvider(); }} className="flex w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white">
              <span className="text-lg">G</span> Continue with Google
            </button>
          </div>
          <div id="recaptcha-container" />
        </section>
      </div>
    </div>
  );
};

export default AuthScreen;
