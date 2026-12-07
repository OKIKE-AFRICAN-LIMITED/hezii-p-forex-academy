import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { BrandMark } from '../components/Navbar';
import { usePlatform } from '../context/PlatformContext';

type AuthMode = 'login' | 'signup' | 'forgot' | 'verify';

export function AuthPage() {
  const {
    user,
    login,
    signUp,
    requestPasswordReset,
    loginAsDemo,
    verifyEmail,
    supabaseConnected,
  } = usePlatform();
  const navigate = useNavigate();

  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [verifyCode, setVerifyCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? 'Login failed');
      return;
    }
    navigate(email.toLowerCase().includes('admin') ? '/admin' : '/dashboard');
  };

  const handleSignUp = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const res = await signUp({ name, email, phone, password });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? 'Sign up failed');
      return;
    }
    if (res.needsEmailConfirmation) {
      setNotice(
        supabaseConnected
          ? `Account created! Check ${email} for your confirmation link, then sign in.`
          : 'Verification code sent to your email. Enter any 6-digit code below to verify.',
      );
      setMode(supabaseConnected ? 'login' : 'verify');
    } else {
      navigate('/dashboard');
    }
  };

  const handleForgot = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const res = await requestPasswordReset(email);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? 'Could not send reset email.');
      return;
    }
    setNotice(`Password reset link sent to ${email}. Check your inbox.`);
  };

  const handleVerify = (e: FormEvent) => {
    e.preventDefault();
    verifyEmail();
    navigate('/dashboard');
  };

  return (
    <section className="min-h-[calc(100vh-72px)] grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* Left Half — Clean Sculptural Brand Canvas (Inspired by Refero/Appwrite Split) */}
      <div className="relative bg-[#0E1111] text-white p-10 sm:p-14 lg:p-16 flex flex-col justify-between overflow-hidden min-h-[320px]">
        {/* Soft sculptural emerald curve */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-[460px] w-[460px] rounded-full border-[48px] border-emerald-400/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-140px] left-[-80px] h-[380px] w-[380px] rounded-full bg-emerald-400/10 blur-[90px]"
        />

        <div className="relative">
          <Link to="/">
            <BrandMark dark />
          </Link>
        </div>

        <div className="relative max-w-md pt-16 lg:pt-0">
          <h1 className="font-serif text-[42px] sm:text-[54px] leading-[1.03] tracking-[-0.02em] text-white">
            Trade like an
            <br />
            institution<span className="text-emerald-400">_</span>
          </h1>
          <p className="mt-4 text-[15px] text-white/60 leading-relaxed">
            Access all 43 structured lessons, HD recordings, live sessions, and your
            student portal.
          </p>
        </div>
      </div>

      {/* Right Half — Minimal, Spacious Form */}
      <div className="flex items-center justify-center p-8 sm:p-14 lg:p-20 bg-white">
        <div className="w-full max-w-[380px] space-y-6">
          <div>
            <h2 className="text-[28px] font-semibold tracking-tight text-[#062C1E]">
              {mode === 'login' && 'Sign in'}
              {mode === 'signup' && 'Create account'}
              {mode === 'forgot' && 'Reset password'}
              {mode === 'verify' && 'Verify email'}
            </h2>
          </div>

          {error && (
            <div className="p-3 rounded-[6px] bg-rose-50 border border-rose-200 text-rose-800 text-[13px]">
              {error}
            </div>
          )}
          {notice && (
            <div className="p-3 rounded-[6px] bg-[#EDF5F0] border border-[#BBD6C6] text-[#062C1E] text-[13px] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0D6B48] shrink-0 mt-0.5" />
              <span>{notice}</span>
            </div>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-[#2F4239] mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] focus:border-[#062C1E] rounded-[6px] px-3.5 py-2.5 text-[14px] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#2F4239] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] focus:border-[#062C1E] rounded-[6px] px-3.5 py-2.5 text-[14px] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#062C1E] hover:bg-[#0B3D2A] disabled:opacity-60 text-white font-medium text-[14px] py-2.5 rounded-[6px] transition-colors cursor-pointer"
              >
                {submitting ? 'Signing in...' : 'Sign in'}
              </button>
            </form>
          )}

          {mode === 'signup' && (
            <form onSubmit={handleSignUp} className="space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-[#2F4239] mb-1.5">
                  Full name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] focus:border-[#062C1E] rounded-[6px] px-3.5 py-2.5 text-[14px] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#2F4239] mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] focus:border-[#062C1E] rounded-[6px] px-3.5 py-2.5 text-[14px] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#2F4239] mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09122788888"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] focus:border-[#062C1E] rounded-[6px] px-3.5 py-2.5 text-[14px] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#2F4239] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] focus:border-[#062C1E] rounded-[6px] px-3.5 py-2.5 text-[14px] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#062C1E] hover:bg-[#0B3D2A] disabled:opacity-60 text-white font-medium text-[14px] py-2.5 rounded-[6px] transition-colors cursor-pointer"
              >
                {submitting ? 'Creating account...' : 'Sign up'}
              </button>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgot} className="space-y-4">
              <p className="text-[13.5px] text-[#4A5D54]">
                Enter your email and we will send you a password reset link.
              </p>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full bg-[#FAFBF9] border border-[#DCE4DE] focus:border-[#062C1E] rounded-[6px] px-3.5 py-2.5 text-[14px] focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#062C1E] hover:bg-[#0B3D2A] disabled:opacity-60 text-white font-medium text-[14px] py-2.5 rounded-[6px] transition-colors cursor-pointer"
              >
                {submitting ? 'Sending...' : 'Send reset link'}
              </button>
            </form>
          )}

          {mode === 'verify' && (
            <form onSubmit={handleVerify} className="space-y-4">
              <p className="text-[13.5px] text-[#4A5D54]">
                Enter the 6-digit code sent to {user?.email || email}.
              </p>
              <input
                type="text"
                required
                value={verifyCode}
                onChange={(e) => setVerifyCode(e.target.value)}
                placeholder="6-digit code"
                className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[6px] px-3.5 py-2.5 text-[14px] font-mono"
              />
              <button
                type="submit"
                className="w-full bg-[#062C1E] text-white font-medium text-[14px] py-2.5 rounded-[6px] cursor-pointer"
              >
                Verify & continue
              </button>
            </form>
          )}

          {/* Clean OR Divider + Instant Demo Access */}
          <div className="relative flex items-center py-1">
            <div className="flex-1 border-t border-[#DCE4DE]" />
            <span className="px-3 text-[11px] font-mono uppercase text-[#6A7D73]">or</span>
            <div className="flex-1 border-t border-[#DCE4DE]" />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                loginAsDemo('student');
                navigate('/dashboard');
              }}
              className="border border-[#DCE4DE] hover:border-[#062C1E] text-[#062C1E] text-[13px] font-medium py-2.5 rounded-[6px] transition-colors cursor-pointer"
            >
              Demo Student
            </button>
            <button
              type="button"
              onClick={() => {
                loginAsDemo('admin');
                navigate('/admin');
              }}
              className="border border-[#DCE4DE] hover:border-[#062C1E] text-[#062C1E] text-[13px] font-medium py-2.5 rounded-[6px] transition-colors cursor-pointer"
            >
              Demo Admin
            </button>
          </div>

          {/* Quiet Footer Links */}
          <div className="flex items-center justify-center gap-4 text-[13px] text-[#4A5D54] pt-2">
            {mode !== 'forgot' && (
              <button
                type="button"
                onClick={() => {
                  setMode('forgot');
                  setError('');
                  setNotice('');
                }}
                className="hover:text-[#062C1E] cursor-pointer"
              >
                Forgot password?
              </button>
            )}
            <span className="text-[#DCE4DE]">|</span>
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'signup' ? 'login' : 'signup');
                setError('');
                setNotice('');
              }}
              className="hover:text-[#062C1E] font-medium cursor-pointer"
            >
              {mode === 'signup' ? 'Sign in' : 'Sign up'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
