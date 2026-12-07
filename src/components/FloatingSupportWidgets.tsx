import { useState, type FormEvent } from 'react';
import { MessageCircle, X, Send, Headphones } from 'lucide-react';
import { SITE_CONFIG } from '../data/academy';

interface ChatMsg {
  id: number;
  sender: 'desk' | 'user';
  text: string;
}

const INITIAL_MESSAGES: ChatMsg[] = [
  {
    id: 1,
    sender: 'desk',
    text: 'Welcome to Hezii_P Forex Academy Live Desk. Ask about our 3-Level Courses, Mentorship, Signals, or Campus Tour.',
  },
];

export function FloatingSupportWidgets() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg: ChatMsg = { id: Date.now(), sender: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const lower = trimmed.toLowerCase();
      let reply =
        'Thank you for reaching out! An admissions advisor has received your message. For immediate 1-on-1 assistance, you can also message us on WhatsApp at 09122788888.';
      if (lower.includes('price') || lower.includes('cost') || lower.includes('fee')) {
        reply =
          'Beginners Level is $149, Intermediate is $249, Advanced is $399, and Executive Cohort Mentorship is $599. We accept Crypto (USDT/BTC), Debit Cards, and International Payments.';
      } else if (lower.includes('signal')) {
        reply =
          'Our Signals Desk includes exact Entry, Stop Loss, multi-tier Take Profit, and Risk Management guidelines starting at $59/month via VIP Telegram.';
      } else if (lower.includes('campus') || lower.includes('tour')) {
        reply =
          'Our 2027 Campus Tour is heading to UNILAG, OAU, and UNIBEN! Registration is free on the Campus Tour page with instant QR attendance tickets.';
      }
      setMessages((prev) => [...prev, { id: Date.now() + 1, sender: 'desk', text: reply }]);
    }, 550);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Live Chat Window */}
      {chatOpen && (
        <div className="w-[330px] sm:w-[360px] bg-white border border-[#DCE4DE] rounded-[6px] shadow-2xl overflow-hidden flex flex-col">
          <div className="bg-[#062C1E] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <div className="text-[13px] font-semibold leading-none">
                  Hezii_P Live Support
                </div>
                <div className="text-[10px] font-mono text-emerald-300 mt-1">
                  Admissions & Student Desk Online
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="text-white/75 hover:text-white cursor-pointer"
              aria-label="Close live chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 space-y-2.5 h-64 overflow-y-auto bg-[#FAFBF9]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] rounded-[4px] px-3 py-2 text-[12.5px] leading-relaxed ${
                  m.sender === 'user'
                    ? 'ml-auto bg-[#062C1E] text-white'
                    : 'bg-white border border-[#DCE4DE] text-[#0B1712]'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="p-2.5 border-t border-[#DCE4DE] bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3 py-2 text-[12.5px] focus:outline-none focus:border-[#062C1E]"
            />
            <button
              type="submit"
              className="p-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-emerald-300 rounded-[3px] cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Buttons Row */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          className="inline-flex items-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white border border-emerald-400/30 shadow-lg px-4 py-3 rounded-full text-[12.5px] font-medium transition-transform hover:scale-[1.02] cursor-pointer"
          aria-label="Toggle live chat"
        >
          <Headphones className="w-4 h-4 text-emerald-300" />
          <span className="hidden sm:inline">Live Chat</span>
        </button>

        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          title={SITE_CONFIG.whatsappLabel}
          className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg px-4 py-3 rounded-full text-[12.5px] font-semibold transition-transform hover:scale-[1.02]"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
