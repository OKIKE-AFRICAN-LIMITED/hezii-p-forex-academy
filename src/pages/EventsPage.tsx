import { useEffect, useState, type FormEvent } from 'react';
import {
  Calendar,
  MapPin,
  Ticket,
  Users,
  CheckCircle2,
  Camera,
  Clock,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { usePlatform, type EventTicket } from '../context/PlatformContext';
import type { AcademyEvent } from '../data/platformData';

function useCountdown(targetIso: string) {
  const [timeLeft, setTimeLeft] = useState(() => {
    const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  });

  useEffect(() => {
    const id = setInterval(() => {
      const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  return timeLeft;
}

export function EventsPage() {
  const { events, gallery, openCheckout, issueFreeEventTicket, user } = usePlatform();
  const upcomingEvents = events.filter((e) => e.status === 'upcoming');
  const pastEvents = events.filter((e) => e.status === 'past');
  const nextFlagship = upcomingEvents[0];
  const countdown = useCountdown(nextFlagship?.isoDate ?? '2027-01-24T09:00:00Z');

  const [freeEventModal, setFreeEventModal] = useState<AcademyEvent | null>(null);
  const [regName, setRegName] = useState(user?.name ?? '');
  const [regEmail, setRegEmail] = useState(user?.email ?? '');
  const [issuedTicket, setIssuedTicket] = useState<EventTicket | null>(null);

  const handleRegister = (event: AcademyEvent) => {
    if (event.priceUsd > 0) {
      openCheckout({
        title: event.title,
        category: 'Event',
        amountUsd: event.priceUsd,
        eventId: event.id,
        eventDate: event.date,
        eventLocation: event.location,
      });
    } else {
      setIssuedTicket(null);
      setFreeEventModal(event);
    }
  };

  const handleFreeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!freeEventModal) return;
    const ticket = issueFreeEventTicket(
      freeEventModal,
      regName.trim() || 'Academy Guest',
      regEmail.trim() || 'guest@heziipforex.com',
    );
    setIssuedTicket(ticket);
  };

  return (
    <>
      <PageHeader
        variant="campus-movement"
        chapterCode="05"
        eyebrow="Summits, Workshops & Live Labs"
        title="Academy Events & Live Gatherings"
        description="Register online for flagship Hezii_P summits, prop-firm workshops, and live execution bootcamps—complete with instant payment confirmation and QR-coded attendance tickets."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Events' }]}
      />

      {/* Flagship Event Countdown Banner */}
      {nextFlagship && (
        <section className="bg-[#062C1E] text-white border-b border-white/10">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-emerald-300">
                <Clock className="w-3.5 h-3.5" />
                Next Flagship Event Countdown
              </div>
              <h2 className="mt-2 font-serif text-[32px] sm:text-[40px] leading-tight">
                {nextFlagship.title}
              </h2>
              <div className="mt-3 flex flex-wrap gap-4 text-[13px] text-white/75">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-emerald-300" />
                  {nextFlagship.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-300" />
                  {nextFlagship.location}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="grid grid-cols-4 gap-2.5 text-center">
                {[
                  { label: 'Days', val: countdown.days },
                  { label: 'Hrs', val: countdown.hours },
                  { label: 'Min', val: countdown.minutes },
                  { label: 'Sec', val: countdown.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="bg-white/10 border border-white/15 rounded-[4px] px-3.5 py-2.5 min-w-[66px]"
                  >
                    <div className="font-mono text-[24px] font-bold text-emerald-300 leading-none">
                      {String(unit.val).padStart(2, '0')}
                    </div>
                    <div className="text-[10px] font-mono uppercase text-white/65 mt-1">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleRegister(nextFlagship)}
                className="inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-[#041D14] font-semibold text-[13.5px] px-5 py-3.5 rounded-[3px] transition-colors cursor-pointer shrink-0"
              >
                <Ticket className="w-4 h-4" />
                Reserve Ticket ({nextFlagship.price})
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Events */}
      <section className="py-16 border-b border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
            Open For Registration
          </div>
          <h2 className="mt-2 font-serif text-[32px] sm:text-[40px] text-[#062C1E] mb-8">
            Upcoming Events
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {upcomingEvents.map((evt) => (
              <div
                key={evt.id}
                className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DCE4DE]">
                    <span className="px-2.5 py-0.5 bg-[#062C1E] text-emerald-300 text-[10.5px] font-mono uppercase tracking-wider rounded-[2px]">
                      {evt.category}
                    </span>
                    <span className="font-mono text-[14px] font-semibold text-[#062C1E]">
                      {evt.price}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-[26px] text-[#062C1E] leading-tight">
                    {evt.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] text-[#4A5D54] leading-relaxed">
                    {evt.summary}
                  </p>
                  <div className="mt-4 space-y-1.5 text-[13px] text-[#2F4239]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#0D6B48]" />
                      <span>{evt.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#0D6B48]" />
                      <span>{evt.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#0D6B48]" />
                      <span>
                        {evt.seatsRemaining} of {evt.seatsTotal} seats remaining
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCE4DE] flex items-center justify-between gap-4">
                  <span className="text-[11.5px] font-mono text-[#0D6B48]">
                    Instant QR Ticket Issued
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRegister(evt)}
                    className="inline-flex items-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[13px] font-medium px-5 py-2.5 rounded-[3px] transition-colors cursor-pointer"
                  >
                    <Ticket className="w-4 h-4 text-emerald-300" />
                    {evt.priceUsd > 0 ? `Pay & Register (${evt.price})` : 'Register Free'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-16 border-b border-[#DCE4DE] bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
            Archive
          </div>
          <h2 className="mt-2 font-serif text-[32px] text-[#062C1E] mb-8">Past Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pastEvents.map((evt) => (
              <div
                key={evt.id}
                className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 space-y-2.5"
              >
                <div className="flex items-center justify-between text-[11px] font-mono uppercase text-[#4A5D54]">
                  <span>{evt.category}</span>
                  <span>{evt.date}</span>
                </div>
                <h3 className="font-serif text-[23px] text-[#062C1E]">{evt.title}</h3>
                <p className="text-[13.5px] text-[#4A5D54] leading-relaxed">{evt.summary}</p>
                <div className="text-[12px] font-mono text-[#0D6B48] pt-1">
                  {evt.location} · Completed ({evt.seatsTotal} Attended)
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
                Event Photography
              </div>
              <h2 className="mt-2 font-serif text-[32px] text-[#062C1E]">Event Gallery</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {gallery.map((item) => (
              <div
                key={item.id}
                className="border border-[#DCE4DE] rounded-[4px] overflow-hidden bg-[#FAFBF9]"
              >
                <div
                  className={`h-44 bg-gradient-to-br ${item.gradient} p-5 flex flex-col justify-between text-white`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 bg-white/15 text-emerald-200 text-[10px] font-mono uppercase rounded-[2px]">
                      {item.category}
                    </span>
                    <Camera className="w-4 h-4 text-white/70" />
                  </div>
                  <div className="font-serif text-[22px] leading-tight">{item.title}</div>
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-mono text-[#0D6B48]">{item.date}</div>
                  <p className="mt-1 text-[13px] text-[#4A5D54] leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Event Registration + QR Ticket Modal */}
      {freeEventModal && (
        <div className="fixed inset-0 z-50 bg-[#041D14]/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#DCE4DE] rounded-[6px] max-w-md w-full p-6 space-y-5">
            {issuedTicket ? (
              <div className="text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#0D6B48] mx-auto" />
                <h3 className="font-serif text-[24px] text-[#062C1E]">
                  Your QR Attendance Ticket
                </h3>
                <div className="flex justify-center">
                  <QrCodeSvg value={issuedTicket.qrPayload} size={140} />
                </div>
                <div className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-3.5 text-left text-[12.5px] space-y-1">
                  <div className="font-mono font-bold text-[#062C1E]">{issuedTicket.id}</div>
                  <div>{issuedTicket.eventTitle}</div>
                  <div className="text-[#4A5D54]">{issuedTicket.attendeeName}</div>
                  <div className="text-[#4A5D54]">{issuedTicket.eventDate}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setFreeEventModal(null)}
                  className="w-full bg-[#062C1E] text-white py-2.5 rounded-[3px] text-[13.5px] font-medium cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleFreeSubmit} className="space-y-4">
                <div>
                  <div className="text-[10.5px] font-mono uppercase text-[#0D6B48] font-semibold">
                    Free Online Registration
                  </div>
                  <h3 className="font-serif text-[24px] text-[#062C1E] mt-1">
                    {freeEventModal.title}
                  </h3>
                </div>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[13.5px]"
                />
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[13.5px]"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setFreeEventModal(null)}
                    className="flex-1 border border-[#DCE4DE] py-2.5 rounded-[3px] text-[13px] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-[#062C1E] text-white py-2.5 rounded-[3px] text-[13px] font-medium cursor-pointer"
                  >
                    Generate QR Ticket
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
