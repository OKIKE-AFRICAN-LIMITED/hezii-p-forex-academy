import { useState, type FormEvent } from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SITE_CONFIG } from '../data/academy';
import { supabase } from '../lib/supabase';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Course & Mentorship Admissions');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (supabase) {
      await supabase.from('contact_messages').insert({
        full_name: name.trim(),
        email: email.trim(),
        subject,
        message: message.trim(),
      });
    }
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      <PageHeader
        variant="journal"
        chapterCode="08"
        eyebrow="Admissions & Official Desk"
        title="Contact Hezii_P Forex Academy"
        description="Speak directly with our admissions desk via phone, WhatsApp, email, or visit our Victoria Island office during business hours."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        actions={
          <>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-[13.5px] font-medium px-5 py-3 rounded-[3px] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Message on WhatsApp
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#EDF5F0] text-[#062C1E] border border-[#062C1E] text-[13.5px] font-mono font-medium px-5 py-3 rounded-[3px] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0D6B48]" />
              Call {SITE_CONFIG.phone}
            </a>
          </>
        }
      />

      <section className="py-16 bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-5 flex items-start gap-4">
              <div className="h-10 w-10 rounded-[3px] bg-[#062C1E] text-emerald-300 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#0D6B48] font-semibold">
                  Phone Number
                </div>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="mt-1 block text-[17px] font-mono font-semibold text-[#062C1E] hover:text-[#0D6B48]"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-5 flex items-start gap-4">
              <div className="h-10 w-10 rounded-[3px] bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#0D6B48] font-semibold">
                  WhatsApp Direct Desk
                </div>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block text-[14.5px] font-semibold text-[#062C1E] hover:text-[#0D6B48] underline underline-offset-4"
                >
                  {SITE_CONFIG.whatsappLabel}
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-5 flex items-start gap-4">
              <div className="h-10 w-10 rounded-[3px] bg-[#062C1E] text-emerald-300 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#0D6B48] font-semibold">
                  Official Email
                </div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-1 block text-[15px] font-mono text-[#062C1E] hover:text-[#0D6B48]"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-5 flex items-start gap-4">
              <div className="h-10 w-10 rounded-[3px] bg-[#062C1E] text-emerald-300 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#0D6B48] font-semibold">
                  Office Address
                </div>
                <p className="mt-1 text-[14px] text-[#3F5249] leading-relaxed">
                  {SITE_CONFIG.officeAddress}
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-5 flex items-start gap-4">
              <div className="h-10 w-10 rounded-[3px] bg-[#062C1E] text-emerald-300 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#0D6B48] font-semibold">
                  Business Hours
                </div>
                <p className="mt-1 text-[13.5px] text-[#3F5249]">{SITE_CONFIG.deskHours}</p>
                <p className="text-[12.5px] text-[#4A5D54] mt-0.5">
                  Saturday: 10:00 – 15:00 WAT · Sunday: Weekly Macro Brief Only
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#DCE4DE] rounded-[4px] p-6 sm:p-8">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#0D6B48] font-semibold">
              Send a Direct Inquiry
            </div>
            <h2 className="mt-2 font-serif text-[30px] text-[#062C1E]">Contact Form</h2>

            {sent ? (
              <div className="mt-6 bg-[#EDF5F0] border border-[#BBD6C6] rounded-[4px] p-6 space-y-2">
                <div className="inline-flex items-center gap-2 text-[#0D6B48] font-semibold">
                  <CheckCircle2 className="w-5 h-5" />
                  Message Received
                </div>
                <p className="text-[14px] text-[#2F4239]">
                  Thank you for contacting Hezii_P Forex Academy. Our admissions desk will respond
                  within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="text-[13px] text-[#062C1E] underline cursor-pointer pt-1"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#4A5D54] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#4A5D54] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#4A5D54] mb-1">
                    Department / Topic
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  >
                    <option>Course & Mentorship Admissions</option>
                    <option>VIP Signals Subscription</option>
                    <option>University Campus Tour Partnership</option>
                    <option>Corporate & Investor Inquiries</option>
                    <option>Technical / Payment Support</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#4A5D54] mb-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can assist you..."
                    className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white font-medium text-[14px] px-6 py-3 rounded-[3px] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-emerald-300" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="bg-white border border-[#DCE4DE] rounded-[4px] overflow-hidden">
            <div className="px-5 py-3 border-b border-[#DCE4DE] flex items-center justify-between text-[12px] font-mono text-[#0D6B48]">
              <span>OFFICE LOCATION MAP · VICTORIA ISLAND, LAGOS</span>
              <span className="text-[#4A5D54]">{SITE_CONFIG.phone}</span>
            </div>
            <iframe
              title="Hezii_P Forex Academy Office Map"
              src="https://www.google.com/maps?q=Victoria+Island+Lagos+Nigeria&output=embed"
              className="w-full h-[340px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
