import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  PlayCircle,
  Download,
  Bell,
  Award,
  Video,
  User,
  Share2,
  Ticket,
  LogOut,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { usePlatform } from '../context/PlatformContext';
import { useCourseProgress } from '../hooks/useCourseProgress';
import { DOWNLOAD_MATERIALS, LIVE_CLASSES } from '../data/platformData';

type StudentTab =
  | 'courses'
  | 'videos'
  | 'downloads'
  | 'live'
  | 'announcements'
  | 'certificates'
  | 'tickets'
  | 'affiliate'
  | 'profile';

export function StudentDashboardPage() {
  const {
    user,
    courses,
    videos,
    notifications,
    certificates,
    tickets,
    logout,
    updateProfile,
    verifyEmail,
    loginAsDemo,
  } = usePlatform();
  const { completedLessons } = useCourseProgress();
  const navigate = useNavigate();

  const [tab, setTab] = useState<StudentTab>('courses');
  const [activeVideoId, setActiveVideoId] = useState<string>(videos[0]?.id ?? '');
  const [profileName, setProfileName] = useState(user?.name ?? '');
  const [profilePhone, setProfilePhone] = useState(user?.phone ?? '');
  const [profileSaved, setProfileSaved] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  if (!user) {
    return (
      <>
        <PageHeader
          eyebrow="Student Portal"
          title="Sign in to access your Student Dashboard"
          description="Access your 43-lesson curriculum, HD video library, Download Centre, live classes, certificates, QR event tickets, and Affiliate Dashboard."
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Student Dashboard' }]}
        />
        <section className="py-16 bg-[#FAFBF9] text-center">
          <div className="max-w-md mx-auto bg-white border border-[#DCE4DE] rounded-[4px] p-8 space-y-4">
            <h2 className="font-serif text-[26px] text-[#062C1E]">Authentication Required</h2>
            <p className="text-[14px] text-[#4A5D54]">
              Log in with your student account or launch the instant Student Demo to explore all
              features.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                to="/auth"
                className="flex-1 bg-[#062C1E] text-white py-2.5 rounded-[3px] text-[13.5px] font-medium"
              >
                Go to Login
              </Link>
              <button
                type="button"
                onClick={() => loginAsDemo('student')}
                className="flex-1 border border-[#062C1E] text-[#062C1E] py-2.5 rounded-[3px] text-[13.5px] font-medium cursor-pointer"
              >
                Enter Demo Student
              </button>
            </div>
          </div>
        </section>
      </>
    );
  }

  const totalLessons = courses.reduce((sum, c) => sum + c.lessonCount, 0);
  const progressPct = totalLessons
    ? Math.round((completedLessons.length / totalLessons) * 100)
    : 0;
  const activeVideo = videos.find((v) => v.id === activeVideoId) ?? videos[0];
  const referralUrl = `${window.location.origin}/auth?ref=${user.referralCode}`;

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    updateProfile({ name: profileName, phone: profilePhone });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const NAV_ITEMS: { id: StudentTab; label: string; icon: typeof BookOpen }[] = [
    { id: 'courses', label: 'My Courses & Progress', icon: BookOpen },
    { id: 'videos', label: 'Watch Videos', icon: PlayCircle },
    { id: 'downloads', label: 'Download Centre', icon: Download },
    { id: 'live', label: 'Join Live Classes', icon: Video },
    { id: 'announcements', label: 'Announcements', icon: Bell },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'tickets', label: 'QR Event Tickets', icon: Ticket },
    { id: 'affiliate', label: 'Referrals & Affiliate', icon: Share2 },
    { id: 'profile', label: 'Update Profile', icon: User },
  ];

  return (
    <>
      <PageHeader
        eyebrow={`Student Dashboard · ${user.approved ? 'Approved Operator' : 'Pending Approval'}`}
        title={`Welcome back, ${user.name}`}
        description="Track your 43-lesson progression, watch HD course recordings, download playbooks, join live trading sessions, and manage your affiliate referrals."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Student Dashboard' }]}
        aside={
          <div className="flex items-center gap-3">
            <div className="bg-white border border-[#DCE4DE] rounded-[4px] px-4 py-3 text-right">
              <div className="text-[10.5px] font-mono uppercase text-[#4A5D54]">Progress</div>
              <div className="font-mono text-[20px] font-bold text-[#0D6B48]">
                {progressPct}%
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-rose-50 border border-[#DCE4DE] text-[#062C1E] px-4 py-3 rounded-[4px] text-[13px] cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        }
      />

      <section className="py-12 bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-3 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-[4px] text-[13.5px] font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#062C1E] text-white border-[#062C1E]'
                      : 'bg-white text-[#2F4239] border-[#DCE4DE] hover:border-[#062C1E]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-emerald-300' : 'text-[#0D6B48]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Main Content Panel */}
          <div className="lg:col-span-9">
            {tab === 'courses' && (
              <div className="space-y-6">
                <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-6">
                  <div className="flex items-center justify-between text-[12px] font-mono text-[#4A5D54]">
                    <span>OVERALL CURRICULUM COMPLETION</span>
                    <span className="text-[#0D6B48] font-semibold">
                      {completedLessons.length} / {totalLessons} Lessons ({progressPct}%)
                    </span>
                  </div>
                  <div className="mt-2.5 h-2.5 bg-[#EDF2EE] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0D6B48] transition-all"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {courses.map((c) => {
                    const nums = c.modules.flatMap((m) => m.lessons.map((l) => l.number));
                    const done = nums.filter((n) => completedLessons.includes(n)).length;
                    return (
                      <div
                        key={c.id}
                        className="bg-white border border-[#DCE4DE] rounded-[4px] p-5 flex flex-col justify-between"
                      >
                        <div>
                          <div className="text-[11px] font-mono uppercase text-[#0D6B48] font-semibold">
                            {c.code} · {c.moduleRange}
                          </div>
                          <h3 className="mt-1.5 font-serif text-[22px] text-[#062C1E]">
                            {c.title}
                          </h3>
                          <div className="mt-2 text-[12px] font-mono text-[#4A5D54]">
                            {done} / {c.lessonCount} lessons completed
                          </div>
                        </div>
                        <Link
                          to={`/courses/${c.id}`}
                          className="mt-5 inline-flex items-center justify-center bg-[#062C1E] text-white text-[13px] py-2.5 rounded-[3px]"
                        >
                          Continue Learning
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {tab === 'videos' && (
              <div className="space-y-6">
                {activeVideo && (
                  <div className="bg-[#062C1E] text-white rounded-[4px] p-6 sm:p-8 space-y-4">
                    <div className="aspect-video bg-[#041D14] border border-white/15 rounded-[4px] flex flex-col items-center justify-center p-6 text-center">
                      <PlayCircle className="w-16 h-16 text-emerald-300 mb-3" />
                      <div className="font-serif text-[24px]">{activeVideo.title}</div>
                      <div className="text-[12px] font-mono text-emerald-300 mt-1">
                        {activeVideo.module} · Instructor: {activeVideo.instructor} ·{' '}
                        {activeVideo.duration}
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-white border border-[#DCE4DE] rounded-[4px] divide-y divide-[#EDF2EE]">
                  {videos.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setActiveVideoId(v.id)}
                      className={`w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer ${
                        activeVideo?.id === v.id ? 'bg-[#EDF5F0]' : 'hover:bg-[#FAFBF9]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <PlayCircle className="w-5 h-5 text-[#0D6B48] shrink-0" />
                        <div>
                          <div className="text-[14px] font-semibold text-[#062C1E]">
                            {v.title}
                          </div>
                          <div className="text-[11.5px] font-mono text-[#4A5D54]">
                            {v.module} · {v.instructor}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-[12px] text-[#0D6B48] shrink-0">
                        {v.duration}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tab === 'downloads' && (
              <div className="bg-white border border-[#DCE4DE] rounded-[4px] divide-y divide-[#EDF2EE]">
                {DOWNLOAD_MATERIALS.map((mat) => (
                  <div
                    key={mat.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-[10.5px] font-mono uppercase text-[#0D6B48] font-semibold">
                        {mat.category} · {mat.format}
                      </span>
                      <div className="text-[15px] font-semibold text-[#062C1E] mt-0.5">
                        {mat.title}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDownloadedId(mat.id);
                        setTimeout(() => setDownloadedId(null), 1800);
                      }}
                      className="inline-flex items-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[12.5px] font-medium px-4 py-2 rounded-[3px] cursor-pointer shrink-0"
                    >
                      {downloadedId === mat.id ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-300" />
                          Downloaded
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4 text-emerald-300" />
                          Download
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            )}

            {tab === 'live' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {LIVE_CLASSES.map((cls) => (
                  <div
                    key={cls.id}
                    className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <span className="px-2 py-0.5 bg-[#EDF5F0] text-[#0D6B48] text-[10.5px] font-mono uppercase rounded-[2px]">
                        {cls.status}
                      </span>
                      <h3 className="mt-3 font-serif text-[22px] text-[#062C1E]">
                        {cls.title}
                      </h3>
                      <div className="mt-2 text-[13px] text-[#4A5D54]">{cls.schedule}</div>
                      <div className="mt-1 text-[12px] font-mono text-[#0D6B48]">
                        Host: {cls.host}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => alert(`Joining live room: ${cls.title}`)}
                      className="mt-5 bg-[#062C1E] text-white text-[13px] font-medium py-2.5 rounded-[3px] cursor-pointer"
                    >
                      Join Live Session
                    </button>
                  </div>
                ))}
              </div>
            )}

            {tab === 'announcements' && (
              <div className="space-y-3">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="bg-white border border-[#DCE4DE] rounded-[4px] p-5 space-y-1"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#0D6B48]">
                      <span className="uppercase">{n.type}</span>
                      <span className="text-[#4A5D54]">{n.date}</span>
                    </div>
                    <h3 className="text-[16px] font-semibold text-[#062C1E]">{n.title}</h3>
                    <p className="text-[13.5px] text-[#4A5D54]">{n.message}</p>
                  </div>
                ))}
              </div>
            )}

            {tab === 'certificates' && (
              <div className="space-y-5">
                {certificates.slice(0, 2).map((cert) => (
                  <div
                    key={cert.id}
                    className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 flex flex-col sm:flex-row items-center justify-between gap-6"
                  >
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-mono uppercase text-[#0D6B48] font-semibold">
                        Verified Certificate · {cert.id}
                      </div>
                      <h3 className="font-serif text-[24px] text-[#062C1E]">
                        {cert.courseTitle}
                      </h3>
                      <div className="text-[13px] text-[#4A5D54]">
                        Issued: {cert.issueDate} · Grade: <strong>{cert.grade}</strong>
                      </div>
                      <Link
                        to={`/verify-certificate?id=${cert.id}`}
                        className="inline-block pt-1 text-[12.5px] font-medium text-[#0D6B48] underline"
                      >
                        Open Public Verification Record →
                      </Link>
                    </div>
                    <QrCodeSvg value={`HEZIIP-CERT|${cert.id}`} size={104} />
                  </div>
                ))}
              </div>
            )}

            {tab === 'tickets' && (
              <div className="space-y-4">
                {tickets.map((tkt) => (
                  <div
                    key={tkt.id}
                    className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 flex flex-col sm:flex-row items-center justify-between gap-6"
                  >
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono uppercase text-[#0D6B48] font-semibold">
                        QR Attendance Pass · {tkt.id}
                      </div>
                      <h3 className="font-serif text-[23px] text-[#062C1E]">
                        {tkt.eventTitle}
                      </h3>
                      <div className="text-[13px] text-[#4A5D54]">{tkt.eventDate}</div>
                      <div className="text-[12.5px] text-[#4A5D54]">{tkt.eventLocation}</div>
                    </div>
                    <QrCodeSvg value={tkt.qrPayload} size={112} />
                  </div>
                ))}
              </div>
            )}

            {tab === 'affiliate' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-5">
                    <div className="text-[11px] font-mono uppercase text-[#4A5D54]">
                      Referral Code
                    </div>
                    <div className="mt-1 font-mono text-[20px] font-bold text-[#062C1E]">
                      {user.referralCode}
                    </div>
                  </div>
                  <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-5">
                    <div className="text-[11px] font-mono uppercase text-[#4A5D54]">
                      Referred Students
                    </div>
                    <div className="mt-1 font-serif text-[32px] leading-none text-[#062C1E]">
                      {user.referralCount}
                    </div>
                  </div>
                  <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-5">
                    <div className="text-[11px] font-mono uppercase text-[#4A5D54]">
                      Commission Earned (15%)
                    </div>
                    <div className="mt-1 font-serif text-[32px] leading-none text-[#0D6B48]">
                      ${user.affiliateEarningsUsd}
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 space-y-3">
                  <h3 className="font-serif text-[24px] text-[#062C1E]">
                    Your Affiliate Referral Link
                  </h3>
                  <p className="text-[13.5px] text-[#4A5D54]">
                    Earn 15% recurring commission on every course or mentorship enrollment made
                    through your link.
                  </p>
                  <div className="flex items-center gap-2 bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5">
                    <code className="text-[12.5px] font-mono text-[#062C1E] flex-1 truncate">
                      {referralUrl}
                    </code>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(referralUrl);
                        setCopiedRef(true);
                        setTimeout(() => setCopiedRef(false), 1800);
                      }}
                      className="inline-flex items-center gap-1 text-[12px] font-mono text-[#0D6B48] cursor-pointer"
                    >
                      {copiedRef ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copiedRef ? 'Copied' : 'Copy Link'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {tab === 'profile' && (
              <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between border-b border-[#EDF2EE] pb-4">
                  <h3 className="font-serif text-[26px] text-[#062C1E]">Profile Settings</h3>
                  {user.emailVerified ? (
                    <span className="inline-flex items-center gap-1 text-[11.5px] font-mono text-[#0D6B48]">
                      <CheckCircle2 className="w-4 h-4" />
                      Email Verified
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={verifyEmail}
                      className="text-[12px] font-mono text-[#0D6B48] underline cursor-pointer"
                    >
                      Verify Email Now
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-4 max-w-lg">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#4A5D54] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#4A5D54] mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#062C1E] text-white px-5 py-2.5 rounded-[3px] text-[13.5px] font-medium cursor-pointer"
                  >
                    {profileSaved ? 'Profile Updated ✓' : 'Save Changes'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
