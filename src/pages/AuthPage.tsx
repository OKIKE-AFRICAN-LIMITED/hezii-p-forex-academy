import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  MailCheck,
  KeyRound,
  UserPlus,
  LogIn,
  CheckCircle2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { usePlatform } from '../context/PlatformContext';

type AuthMode = 'login' | 'signup' | 'forgot' | 'verify';

export function AuthPage() {
  const { user, login, signUp, loginAsDemo, verifyEmail } = usePlatform();
  const navigate = useNavigate();

  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [verifyCode, setVerifyCode] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error ?? 'Login failed');
      return;
    }
    navigate(email.toLowerCase().includes('admin') ? '/admin' : '/dashboard');
  };

  const handleSignUp = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const res = signUp({ name, email, phone });
    if (!res.ok) {
      setError(res.error ?? 'Sign up failed');
      return;
    }
    setNotice('Verification code sent to your email. Enter any 6-digit code below to verify.');
    setMode('verify');
  };

  const handleForgot = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice(`Password reset link sent to ${email}. Check your inbox.`);
  };

  const handleVerify = (e: FormEvent) => {
    e.preventDefault();
    verifyEmail();
    navigate('/dashboard');
  };

  return (
    <>
      <PageHeader
        eyebrow="Hezii_P Portal Access"
        title="Student & Admin Authentication"
        description="Sign in to access your courses, video library, certificates, affiliate dashboard, or academy administration desk."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Portal Login' }]}
      />

      <section className="py-16 bg-[#FAFBF9]">
        <div className="max-w-lg mx-auto px-4">
          <div className="bg-white border border-[#DCE4DE] rounded-[6px] overflow-hidden shadow-sm">
            {/* Mode Tabs */}
            <div className="grid grid-cols-4 border-b border-[#DCE4DE] bg-[#FAFBF9] text-[11.5px] font-mono uppercase">
              {(
                [
                  { id: 'login', label: 'Login' },
                  { id: 'signup', label: 'Sign Up' },
                  { id: 'forgot', label: 'Reset' },
                  { id: 'verify', label: 'Verify' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setMode(tab.id);
                    setError('');
                    setNotice('');
                  }}
                  className={`py-3 text-center transition-colors cursor-pointer ${
                    mode === tab.id
                      ? 'bg-[#062C1E] text-emerald-300 font-semibold'
                      : 'text-[#4A5D54] hover:text-[#062C1E]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              {error && (
                <div className="p-3 rounded-[3px] bg-rose-50 border border-rose-200 text-rose-800 text-[13px]">
                  {error}
                </div>
              )}
              {notice && (
                <div className="p-3 rounded-[3px] bg-[#EDF5F0] border border-[#BBD6C6] text-[#062C1E] text-[13px] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6B48] shrink-0 mt-0.5" />
                  <span>{notice}</span>
                </div>
              )}

              {mode === 'login' && (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#4A5D54] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@heziipforex.com"
                      className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#4A5D54] mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white font-medium text-[14px] py-3 rounded-[3px] cursor-pointer"
                  >
                    <LogIn className="w-4 h-4 text-emerald-300" />
                    Sign In
                  </button>
                </form>
              )}

              {mode === 'signup' && (
                <form onSubmit={handleSignUp} className="space-y-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp Number"
                    className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create Password"
                    className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white font-medium text-[14px] py-3 rounded-[3px] cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4 text-emerald-300" />
                    Create Student Account
                  </button>
                </form>
              )}

              {mode === 'forgot' && (
                <form onSubmit={handleForgot} className="space-y-4">
                  <p className="text-[13.5px] text-[#4A5D54]">
                    Enter your registered email address and we will send you a secure password
                    reset link.
                  </p>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#062C1E] text-white font-medium text-[14px] py-3 rounded-[3px] cursor-pointer"
                  >
                    <KeyRound className="w-4 h-4 text-emerald-300" />
                    Send Reset Link
                  </button>
                </form>
              )}

              {mode === 'verify' && (
                <form onSubmit={handleVerify} className="space-y-4">
                  <p className="text-[13.5px] text-[#4A5D54]">
                    Verify your email address {user ? `(${user.email})` : ''} to activate full
                    dashboard downloads and certificates.
                  </p>
                  <input
                    type="text"
                    required
                    value={verifyCode}
                    onChange={(e) => setVerifyCode(e.target.value)}
                    placeholder="Enter 6-digit verification code (e.g. 482910)"
                    className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px] font-mono"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#062C1E] text-white font-medium text-[14px] py-3 rounded-[3px] cursor-pointer"
                  >
                    <MailCheck className="w-4 h-4 text-emerald-300" />
                    Verify Email & Enter Dashboard
                  </button>
                </form>
              )}

              {/* Instant Demo Access */}
              <div className="pt-5 border-t border-[#DCE4DE] space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#4A5D54] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0D6B48]" />
                  Quick Preview Portal Access
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      loginAsDemo('student');
                      navigate('/dashboard');
                    }}
                    className="border border-[#062C1E] text-[#062C1E] hover:bg-[#062C1E] hover:text-white text-[12.5px] font-medium py-2.5 rounded-[3px] transition-colors cursor-pointer"
                  >
                    Demo Student Login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      loginAsDemo('admin');
                      navigate('/admin');
                    }}
                    className="bg-[#EDF5F0] border border-[#BBD6C6] text-[#062C1E] hover:bg-[#062C1E] hover:text-white text-[12.5px] font-medium py-2.5 rounded-[3px] transition-colors cursor-pointer"
                  >
                    Demo Admin Login
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
