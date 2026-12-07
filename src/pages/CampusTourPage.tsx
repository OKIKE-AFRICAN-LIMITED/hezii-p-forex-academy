import { useState, type FormEvent } from 'react';
import {
  GraduationCap,
  MapPin,
  Calendar,
  PlayCircle,
  Award,
  CheckCircle2,
  Camera,
  Quote,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { CAMPUS_TOURS } from '../data/platformData';
import { usePlatform } from '../context/PlatformContext';

export function CampusTourPage() {
  const { gallery, pushNotification } = usePlatform();
  const [selectedUni, setSelectedUni] = useState(CAMPUS_TOURS.upcoming[0].university);
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [campusPass, setCampusPass] = useState<{
    id: string;
    name: string;
    university: string;
  } | null>(null);

  const campusGallery = gallery.filter((g) => g.category === 'Campus Tour');

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    const id = `CAMPUS-HZP-${Math.floor(10000 + Math.random() * 89999)}`;
    setCampusPass({ id, name: studentName.trim(), university: selectedUni });
    pushNotification({
      title: `Campus Tour Pass Issued (${id})`,
      message: `Reserved free undergraduate seat for ${selectedUni}.`,
      type: 'event',
    });
  };

  return (
    <>
      <PageHeader
        variant="campus-movement"
        chapterCode="06"
        eyebrow="The Hezii_P University Movement"
        title="Empowering University Campuses With Real Financial Literacy"
        description="We take structured Forex education, risk management workshops, and full mentorship scholarships directly to university auditoriums—equipping the next generation of disciplined traders."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Campus Tour' }]}
        actions={
          <a
            href="#campus-register"
            className="inline-flex items-center gap-2 bg-amber-300 hover:bg-amber-200 text-[#041D14] font-semibold text-[13.5px] px-5 py-3 rounded-[3px] transition-colors"
          >
            <GraduationCap className="w-4 h-4" />
            Reserve Free Student Pass
          </a>
        }
        aside={
          <div className="bg-white/[0.08] border border-amber-300/25 rounded-[4px] p-5 grid grid-cols-2 gap-4 min-w-[260px]">
            <div>
              <div className="font-serif text-[30px] leading-none text-white">2,570+</div>
              <div className="text-[10.5px] font-mono uppercase text-white/65 mt-1">
                Students Reached
              </div>
            </div>
            <div>
              <div className="font-serif text-[30px] leading-none text-amber-300">35+</div>
              <div className="text-[10.5px] font-mono uppercase text-white/65 mt-1">
                Scholarships Given
              </div>
            </div>
          </div>
        }
      />

      {/* Upcoming Universities */}
      <section className="py-16 border-b border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
            2027 Tour Schedule
          </div>
          <h2 className="mt-2 font-serif text-[32px] sm:text-[40px] text-[#062C1E] mb-8">
            Upcoming Universities
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CAMPUS_TOURS.upcoming.map((stop) => (
              <div
                key={stop.id}
                className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase text-[#0D6B48] font-semibold">
                    <span>{stop.city}</span>
                    <span>{stop.expectedAttendees}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-[25px] text-[#062C1E] leading-tight">
                    {stop.university}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] text-[#4A5D54] leading-relaxed">
                    Theme: {stop.topic}
                  </p>
                  <div className="mt-4 space-y-1.5 text-[13px] text-[#2F4239]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#0D6B48]" />
                      <span>{stop.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#0D6B48]" />
                      <span>{stop.venue}</span>
                    </div>
                  </div>
                </div>
                <a
                  href="#campus-register"
                  onClick={() => setSelectedUni(stop.university)}
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[13px] font-medium py-2.5 rounded-[3px] transition-colors"
                >
                  <GraduationCap className="w-4 h-4 text-emerald-300" />
                  Reserve Free Student Seat
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Campus Tours */}
      <section className="py-16 border-b border-[#DCE4DE] bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
            Movement Impact
          </div>
          <h2 className="mt-2 font-serif text-[32px] text-[#062C1E] mb-8">
            Past Campus Tours
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAMPUS_TOURS.past.map((stop) => (
              <div
                key={stop.id}
                className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 space-y-3"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-[#0D6B48] font-semibold">
                  <span>{stop.date}</span>
                  <span>{stop.attendees}</span>
                </div>
                <h3 className="font-serif text-[23px] text-[#062C1E]">{stop.university}</h3>
                <p className="text-[13.5px] text-[#4A5D54] leading-relaxed">
                  {stop.highlight}
                </p>
                <div className="pt-2 border-t border-[#EDF2EE] inline-flex items-center gap-1.5 text-[12px] font-mono text-[#062C1E]">
                  <Award className="w-3.5 h-3.5 text-[#0D6B48]" />
                  <span>{stop.scholarships}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos & Pictures Gallery */}
      <section className="py-16 border-b border-[#DCE4DE] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Campus Tour Videos */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              Documentary & Highlights
            </div>
            <h2 className="mt-2 font-serif text-[32px] text-[#062C1E] mb-6">
              Campus Tour Videos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CAMPUS_TOURS.videos.map((vid) => (
                <div
                  key={vid.id}
                  className="border border-[#DCE4DE] rounded-[4px] overflow-hidden bg-[#FAFBF9]"
                >
                  <div className="h-44 bg-[#062C1E] text-white p-5 flex flex-col justify-between relative">
                    <div className="flex items-center justify-between text-[11px] font-mono text-emerald-300">
                      <span>{vid.duration}</span>
                      <span>{vid.views}</span>
                    </div>
                    <PlayCircle className="w-12 h-12 text-emerald-300/90 mx-auto" />
                    <div className="text-[11px] font-mono text-white/70">
                      Hezii_P Media Production
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-[15.5px] font-semibold text-[#062C1E]">
                      {vid.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#4A5D54] leading-relaxed">
                      {vid.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Campus Tour Pictures Gallery */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              Pictures & Gallery
            </div>
            <h2 className="mt-2 font-serif text-[32px] text-[#062C1E] mb-6">
              Moments From Campus
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {campusGallery.map((pic) => (
                <div
                  key={pic.id}
                  className="border border-[#DCE4DE] rounded-[4px] overflow-hidden bg-[#FAFBF9]"
                >
                  <div
                    className={`h-44 bg-gradient-to-br ${pic.gradient} p-5 flex flex-col justify-between text-white`}
                  >
                    <Camera className="w-4 h-4 text-emerald-200 self-end" />
                    <div className="font-serif text-[22px] leading-tight">{pic.title}</div>
                  </div>
                  <div className="p-4">
                    <div className="text-[11px] font-mono text-[#0D6B48]">{pic.date}</div>
                    <p className="mt-1 text-[13px] text-[#4A5D54]">{pic.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Student Testimonials & Sponsors */}
      <section className="py-16 border-b border-[#DCE4DE] bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              Voices From Campus
            </div>
            <h2 className="mt-2 font-serif text-[32px] text-[#062C1E] mb-8">
              Student Testimonials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CAMPUS_TOURS.testimonials.map((t) => (
                <div
                  key={t.name}
                  className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 space-y-4"
                >
                  <Quote className="w-5 h-5 text-[#0D6B48]" />
                  <p className="text-[14px] text-[#3F5249] leading-relaxed">“{t.quote}”</p>
                  <div className="pt-3 border-t border-[#EDF2EE]">
                    <div className="text-[14px] font-semibold text-[#062C1E]">{t.name}</div>
                    <div className="text-[12px] font-mono text-[#4A5D54]">{t.school}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sponsors */}
          <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-7">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold text-center">
              Official Campus Tour Sponsors & Partners
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
              {CAMPUS_TOURS.sponsors.map((sponsor) => (
                <span
                  key={sponsor}
                  className="px-4 py-2.5 bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] text-[13px] font-mono font-semibold text-[#062C1E]"
                >
                  {sponsor}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Online Campus Tour Registration */}
      <section id="campus-register" className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[6px] p-6 sm:p-9">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0D6B48] font-semibold">
              Free Undergraduate Registration
            </div>
            <h2 className="mt-2 font-serif text-[30px] text-[#062C1E]">
              Register for an Upcoming Campus Tour
            </h2>
            <p className="mt-2 text-[14px] text-[#4A5D54]">
              Reserve your seat and receive an instant QR attendance pass for campus check-in and
              scholarship eligibility.
            </p>

            {campusPass ? (
              <div className="mt-6 bg-white border border-[#DCE4DE] rounded-[4px] p-6 flex flex-col sm:flex-row items-center gap-6">
                <QrCodeSvg value={`HEZIIP|${campusPass.id}|${campusPass.university}`} size={130} />
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase text-[#0D6B48] font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    Seat Confirmed
                  </div>
                  <div className="font-mono font-bold text-[17px] text-[#062C1E]">
                    {campusPass.id}
                  </div>
                  <div className="text-[14px] font-medium text-[#062C1E]">{campusPass.name}</div>
                  <div className="text-[13px] text-[#4A5D54]">{campusPass.university}</div>
                  <button
                    type="button"
                    onClick={() => setCampusPass(null)}
                    className="mt-2 text-[12px] text-[#0D6B48] underline cursor-pointer"
                  >
                    Register another student
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="mt-6 space-y-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#4A5D54] mb-1">
                    Select University Stop
                  </label>
                  <select
                    value={selectedUni}
                    onChange={(e) => setSelectedUni(e.target.value)}
                    className="w-full bg-white border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  >
                    {CAMPUS_TOURS.upcoming.map((u) => (
                      <option key={u.id} value={u.university}>
                        {u.university} — {u.date}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Full Name"
                    className="bg-white border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                  <input
                    type="email"
                    required
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="Email Address"
                    className="bg-white border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                </div>
                <input
                  type="text"
                  required
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Faculty / Department & Level (e.g. Economics, 300L)"
                  className="w-full bg-white border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                />
                <button
                  type="submit"
                  className="w-full bg-[#062C1E] hover:bg-[#0B3D2A] text-white font-medium text-[14px] py-3 rounded-[3px] transition-colors cursor-pointer"
                >
                  Confirm Registration & Generate QR Pass
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
