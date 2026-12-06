import { useEffect, useState, type FormEvent } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { MENTORSHIP_TIERS, SITE_CONFIG } from '../data/academy';

interface ApplicationModalProps {
  open: boolean;
  defaultTier?: string;
  onClose: () => void;
}

export function ApplicationModal({ open, defaultTier = 'cohort', onClose }: ApplicationModalProps) {
  const [selectedTier, setSelectedTier] = useState(defaultTier);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [telegramOrPhone, setTelegramOrPhone] = useState('');
  const [experience, setExperience] = useState('Intermediate (6–24 months)');
  const [goal, setGoal] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedTier(defaultTier);
  }, [defaultTier]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFullName('');
    setEmail('');
    setTelegramOrPhone('');
    setGoal('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041D14]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-xl bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#062C1E] text-white flex items-start justify-between gap-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-emerald-300">
              {SITE_CONFIG.brandName} · Admissions
            </div>
            <h3 id="apply-modal-title" className="mt-1 font-serif text-[26px] leading-tight">
              Program Application & Intake
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-1.5 text-white/70 hover:text-white rounded-[2px] cursor-pointer"
            aria-label="Close application modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 overflow-y-auto">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-[#EDF5F0] text-[#0D6B48] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-[28px] text-[#062C1E]">Application Received</h4>
              <p className="text-[14.5px] text-[#4A5D54] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-[#062C1E]">{fullName}</span>. Our
                admissions desk has logged your interest for{' '}
                <span className="font-mono text-[#062C1E]">
                  {MENTORSHIP_TIERS.find((t) => t.id === selectedTier)?.name ?? 'Executive Cohort'}
                </span>{' '}
                and will follow up via email within 24 hours with onboarding details.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[13.5px] font-medium px-6 py-2.5 rounded-[3px] cursor-pointer"
                >
                  Return to Academy
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#4A5D54] mb-1.5">
                  Selected Track
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {MENTORSHIP_TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier.id)}
                      className={`text-left p-3 rounded-[3px] border text-[12px] transition-colors cursor-pointer ${
                        selectedTier === tier.id
                          ? 'bg-[#062C1E] text-white border-[#062C1E]'
                          : 'bg-white text-[#0B1712] border-[#DCE4DE] hover:border-[#062C1E]/40'
                      }`}
                    >
                      <div className="font-semibold leading-snug">{tier.name}</div>
                      <div
                        className={`mt-1 font-mono text-[11px] ${
                          selectedTier === tier.id ? 'text-emerald-300' : 'text-[#4A5D54]'
                        }`}
                      >
                        {tier.price}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="app-name"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#4A5D54] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="app-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Mensah"
                    className="w-full bg-white border border-[#C8D5CC] rounded-[3px] px-3.5 py-2.5 text-[14px] text-[#0B1712] focus:outline-none focus:border-[#062C1E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="app-email"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#4A5D54] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="app-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@domain.com"
                    className="w-full bg-white border border-[#C8D5CC] rounded-[3px] px-3.5 py-2.5 text-[14px] text-[#0B1712] focus:outline-none focus:border-[#062C1E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="app-contact"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#4A5D54] mb-1.5"
                  >
                    Telegram or WhatsApp *
                  </label>
                  <input
                    id="app-contact"
                    type="text"
                    required
                    value={telegramOrPhone}
                    onChange={(e) => setTelegramOrPhone(e.target.value)}
                    placeholder="@handle or +234..."
                    className="w-full bg-white border border-[#C8D5CC] rounded-[3px] px-3.5 py-2.5 text-[14px] text-[#0B1712] focus:outline-none focus:border-[#062C1E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="app-exp"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#4A5D54] mb-1.5"
                  >
                    Trading Experience
                  </label>
                  <select
                    id="app-exp"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full bg-white border border-[#C8D5CC] rounded-[3px] px-3.5 py-2.5 text-[14px] text-[#0B1712] focus:outline-none focus:border-[#062C1E]"
                  >
                    <option>Beginner (0–6 months)</option>
                    <option>Intermediate (6–24 months)</option>
                    <option>Experienced (2+ years)</option>
                    <option>Prop-Firm / Funded Trader</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="app-goal"
                  className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#4A5D54] mb-1.5"
                >
                  Primary Objective (Optional)
                </label>
                <textarea
                  id="app-goal"
                  rows={3}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="e.g., Build a repeatable London session plan and pass a $50K evaluation..."
                  className="w-full bg-white border border-[#C8D5CC] rounded-[3px] px-3.5 py-2.5 text-[14px] text-[#0B1712] focus:outline-none focus:border-[#062C1E]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[14px] font-medium py-3.5 rounded-[3px] transition-colors cursor-pointer"
              >
                Submit Application
                <ArrowRight className="w-4 h-4 text-emerald-300" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
