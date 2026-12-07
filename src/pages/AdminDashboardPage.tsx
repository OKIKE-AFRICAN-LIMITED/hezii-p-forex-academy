import { useState, type FormEvent } from 'react';
import {
  BookPlus,
  Video,
  FileText,
  Users,
  CreditCard,
  CalendarPlus,
  ImagePlus,
  BellPlus,
  BarChart3,
  Download,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { usePlatform } from '../context/PlatformContext';
import type { BlogPost } from '../data/platformData';

type AdminTab =
  | 'overview'
  | 'courses'
  | 'videos'
  | 'blog'
  | 'users'
  | 'payments'
  | 'events'
  | 'gallery'
  | 'notifications'
  | 'reports';

export function AdminDashboardPage() {
  const {
    user,
    users,
    courses,
    videos,
    blogPosts,
    events,
    gallery,
    payments,
    loginAsDemo,
    addCourse,
    addVideo,
    addBlogPost,
    approveStudent,
    toggleUserRole,
    updatePaymentStatus,
    addEvent,
    addGalleryItem,
    pushNotification,
  } = usePlatform();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [statusMsg, setStatusMsg] = useState('');

  // Form states
  const [courseTitle, setCourseTitle] = useState('');
  const [coursePrice, setCoursePrice] = useState('199');
  const [courseDuration, setCourseDuration] = useState('4 Weeks');

  const [vidTitle, setVidTitle] = useState('');
  const [vidModule, setVidModule] = useState('Module 01');
  const [vidDuration, setVidDuration] = useState('25:00');

  const [postTitle, setPostTitle] = useState('');
  const [postCat, setPostCat] = useState<BlogPost['category']>('Market Updates');
  const [postExcerpt, setPostExcerpt] = useState('');

  const [evtTitle, setEvtTitle] = useState('');
  const [evtDate, setEvtDate] = useState('March 28, 2027 · 10:00 AM WAT');
  const [evtLocation, setEvtLocation] = useState('Lagos & Online');
  const [evtPrice, setEvtPrice] = useState('25');

  const [galTitle, setGalTitle] = useState('');
  const [galCaption, setGalCaption] = useState('');

  const [notifTitle, setNotifTitle] = useState('');
  const [notifBody, setNotifBody] = useState('');

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  if (!user || user.role !== 'admin') {
    return (
      <>
        <PageHeader
          eyebrow="Restricted Administration"
          title="Hezii_P Admin Control Desk"
          description="Sign in with an administrator account to manage courses, videos, blog posts, student approvals, payments, events, gallery, notifications, and reports."
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Admin Dashboard' }]}
        />
        <section className="py-16 bg-[#FAFBF9] text-center">
          <div className="max-w-md mx-auto bg-white border border-[#DCE4DE] rounded-[4px] p-8 space-y-4">
            <ShieldCheck className="w-10 h-10 text-[#0D6B48] mx-auto" />
            <h2 className="font-serif text-[26px] text-[#062C1E]">Admin Access Required</h2>
            <p className="text-[14px] text-[#4A5D54]">
              Launch the Demo Admin session to test all 10 administration tools live.
            </p>
            <button
              type="button"
              onClick={() => loginAsDemo('admin')}
              className="w-full bg-[#062C1E] text-white py-3 rounded-[3px] text-[14px] font-medium cursor-pointer"
            >
              Enter Demo Admin Dashboard
            </button>
          </div>
        </section>
      </>
    );
  }

  const totalRevenue = payments
    .filter((p) => p.status === 'Confirmed')
    .reduce((sum, p) => sum + p.amountUsd, 0);

  const handleAddCourse = (e: FormEvent) => {
    e.preventDefault();
    const num = courses.length + 1;
    addCourse({
      id: `custom-${Date.now()}`,
      code: `Level 0${num}`,
      title: courseTitle.trim(),
      moduleRange: `Module ${num + 7}`,
      lessonRange: 'Custom Track',
      lessonCount: 4,
      duration: courseDuration,
      price: `$${coursePrice}`,
      priceUsd: Number(coursePrice) || 199,
      summary: 'Newly published Hezii_P Forex Academy specialty course.',
      overview: 'Structured specialty curriculum published via the Admin Control Desk.',
      requirements: ['Basic Forex trading literacy'],
      benefits: ['Full HD video access', 'Downloadable templates', 'Verified Certificate'],
      modules: [
        {
          code: `Module ${num + 7}`,
          name: courseTitle.trim(),
          lessons: [
            { number: 44, title: 'Core Framework & Market Setup' },
            { number: 45, title: 'Execution & Risk Calibration' },
          ],
        },
      ],
    });
    setCourseTitle('');
    flash('New course published live to /courses!');
  };

  const handleAddVideo = (e: FormEvent) => {
    e.preventDefault();
    addVideo({
      levelId: 'beginner',
      title: vidTitle.trim(),
      module: vidModule,
      duration: vidDuration,
      instructor: 'Hezii_P',
    });
    setVidTitle('');
    flash('Video uploaded to Student Dashboard video library!');
  };

  const handleAddPost = (e: FormEvent) => {
    e.preventDefault();
    addBlogPost({
      title: postTitle.trim(),
      category: postCat,
      author: 'Hezii_P Admin Desk',
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      readTime: '4 min read',
      excerpt: postExcerpt.trim(),
      content: [postExcerpt.trim()],
    });
    setPostTitle('');
    setPostExcerpt('');
    flash('Blog article published live to /blog!');
  };

  const handleAddEvent = (e: FormEvent) => {
    e.preventDefault();
    addEvent({
      title: evtTitle.trim(),
      date: evtDate,
      isoDate: '2027-03-28T09:00:00Z',
      location: evtLocation,
      category: 'Workshop',
      status: 'upcoming',
      price: Number(evtPrice) > 0 ? `$${evtPrice}` : 'Free',
      priceUsd: Number(evtPrice) || 0,
      seatsTotal: 250,
      seatsRemaining: 250,
      summary: 'Official Hezii_P Forex Academy live event published from Admin Desk.',
    });
    setEvtTitle('');
    flash('Event published live to /events!');
  };

  const handleAddGallery = (e: FormEvent) => {
    e.preventDefault();
    addGalleryItem({
      title: galTitle.trim(),
      category: 'Campus Tour',
      date: 'December 2026',
      caption: galCaption.trim(),
      gradient: 'from-[#062C1E] via-[#0F5239] to-[#10B981]',
    });
    setGalTitle('');
    setGalCaption('');
    flash('Photo uploaded to Event & Campus Tour Gallery!');
  };

  const handleSendNotif = (e: FormEvent) => {
    e.preventDefault();
    pushNotification({
      title: notifTitle.trim(),
      message: notifBody.trim(),
      type: 'announcement',
    });
    setNotifTitle('');
    setNotifBody('');
    flash('Notification broadcast sent to all students!');
  };

  const handleExportCsv = () => {
    const rows = [
      ['Payment ID', 'Student', 'Email', 'Item', 'Amount USD', 'Method', 'Status', 'Date'],
      ...payments.map((p) => [
        p.id,
        p.userName,
        p.userEmail,
        p.itemTitle,
        String(p.amountUsd),
        p.method,
        p.status,
        p.date,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'heziip-academy-payments-report.csv';
    a.click();
    URL.revokeObjectURL(url);
    flash('CSV report exported!');
  };

  const TABS: { id: AdminTab; label: string; icon: typeof BarChart3 }[] = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'courses', label: 'Add Courses', icon: BookPlus },
    { id: 'videos', label: 'Upload Videos', icon: Video },
    { id: 'blog', label: 'Create Blog Posts', icon: FileText },
    { id: 'users', label: 'Approve & Manage Users', icon: Users },
    { id: 'payments', label: 'Manage Payments', icon: CreditCard },
    { id: 'events', label: 'Manage Events', icon: CalendarPlus },
    { id: 'gallery', label: 'Upload Gallery', icon: ImagePlus },
    { id: 'notifications', label: 'Send Notifications', icon: BellPlus },
    { id: 'reports', label: 'Generate Reports', icon: Download },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Executive Control Panel"
        title="Hezii_P Admin Dashboard"
        description="Manage courses, video uploads, blog articles, student approvals, payment confirmations, events, gallery media, push notifications, and financial reports."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Admin Dashboard' }]}
      />

      <section className="py-12 bg-[#FAFBF9]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-3 space-y-1.5">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-[4px] text-[13px] font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#062C1E] text-white border-[#062C1E]'
                      : 'bg-white text-[#2F4239] border-[#DCE4DE] hover:border-[#062C1E]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-emerald-300' : 'text-[#0D6B48]'}`} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </aside>

          <div className="lg:col-span-9 space-y-6">
            {statusMsg && (
              <div className="bg-[#EDF5F0] border border-[#BBD6C6] text-[#062C1E] rounded-[4px] px-4 py-3 text-[13.5px] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D6B48]" />
                <span>{statusMsg}</span>
              </div>
            )}

            {tab === 'overview' && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Confirmed Revenue', val: `$${totalRevenue.toLocaleString()}` },
                  { label: 'Registered Users', val: String(users.length) },
                  { label: 'Published Courses', val: String(courses.length) },
                  { label: 'Active Events', val: String(events.length) },
                  { label: 'Course Videos', val: String(videos.length) },
                  { label: 'Blog Articles', val: String(blogPosts.length) },
                  { label: 'Gallery Photos', val: String(gallery.length) },
                  {
                    label: 'Pending Approvals',
                    val: String(users.filter((u) => !u.approved).length),
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white border border-[#DCE4DE] rounded-[4px] p-5"
                  >
                    <div className="text-[11px] font-mono uppercase text-[#4A5D54]">
                      {stat.label}
                    </div>
                    <div className="mt-2 font-serif text-[32px] leading-none text-[#062C1E]">
                      {stat.val}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'courses' && (
              <form
                onSubmit={handleAddCourse}
                className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 space-y-4 max-w-xl"
              >
                <h2 className="font-serif text-[26px] text-[#062C1E]">Add New Course</h2>
                <input
                  type="text"
                  required
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  placeholder="Course Title (e.g. Gold XAU/USD Scalping Intensive)"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    required
                    value={coursePrice}
                    onChange={(e) => setCoursePrice(e.target.value)}
                    placeholder="Price (USD)"
                    className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                  <input
                    type="text"
                    required
                    value={courseDuration}
                    onChange={(e) => setCourseDuration(e.target.value)}
                    placeholder="Duration"
                    className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#062C1E] text-white px-5 py-2.5 rounded-[3px] text-[13.5px] font-medium cursor-pointer"
                >
                  Publish Course Live
                </button>
              </form>
            )}

            {tab === 'videos' && (
              <form
                onSubmit={handleAddVideo}
                className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 space-y-4 max-w-xl"
              >
                <h2 className="font-serif text-[26px] text-[#062C1E]">Upload Course Video</h2>
                <input
                  type="text"
                  required
                  value={vidTitle}
                  onChange={(e) => setVidTitle(e.target.value)}
                  placeholder="Video Lesson Title"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={vidModule}
                    onChange={(e) => setVidModule(e.target.value)}
                    placeholder="Module (e.g. Module 04)"
                    className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                  <input
                    type="text"
                    value={vidDuration}
                    onChange={(e) => setVidDuration(e.target.value)}
                    placeholder="Duration (e.g. 28:15)"
                    className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#062C1E] text-white px-5 py-2.5 rounded-[3px] text-[13.5px] font-medium cursor-pointer"
                >
                  Upload Video Lesson
                </button>
              </form>
            )}

            {tab === 'blog' && (
              <form
                onSubmit={handleAddPost}
                className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 space-y-4 max-w-xl"
              >
                <h2 className="font-serif text-[26px] text-[#062C1E]">Create Blog Post</h2>
                <input
                  type="text"
                  required
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  placeholder="Article Headline"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                />
                <select
                  value={postCat}
                  onChange={(e) => setPostCat(e.target.value as BlogPost['category'])}
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                >
                  <option>Educational Articles</option>
                  <option>Trading Psychology</option>
                  <option>Market Updates</option>
                  <option>Forex Tips</option>
                  <option>News</option>
                  <option>Investment Articles</option>
                </select>
                <textarea
                  required
                  rows={4}
                  value={postExcerpt}
                  onChange={(e) => setPostExcerpt(e.target.value)}
                  placeholder="Article summary & body..."
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                />
                <button
                  type="submit"
                  className="bg-[#062C1E] text-white px-5 py-2.5 rounded-[3px] text-[13.5px] font-medium cursor-pointer"
                >
                  Publish Article
                </button>
              </form>
            )}

            {tab === 'users' && (
              <div className="bg-white border border-[#DCE4DE] rounded-[4px] overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead className="bg-[#062C1E] text-white font-mono text-[11px] uppercase">
                    <tr>
                      <th className="py-3 px-4">User</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF2EE]">
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-[#062C1E]">{u.name}</div>
                          <div className="text-[12px] text-[#4A5D54]">{u.email}</div>
                        </td>
                        <td className="py-3 px-4 font-mono uppercase text-[11.5px]">{u.role}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 rounded-[2px] text-[11px] font-mono ${
                              u.approved
                                ? 'bg-[#EDF5F0] text-[#0D6B48]'
                                : 'bg-amber-50 text-amber-800'
                            }`}
                          >
                            {u.approved ? 'Approved' : 'Pending'}
                          </span>
                        </td>
                        <td className="py-3 px-4 flex items-center gap-2">
                          {!u.approved && (
                            <button
                              type="button"
                              onClick={() => {
                                approveStudent(u.id);
                                flash(`Approved student: ${u.name}`);
                              }}
                              className="px-2.5 py-1 bg-[#062C1E] text-white rounded-[2px] text-[11.5px] cursor-pointer"
                            >
                              Approve Student
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleUserRole(u.id)}
                            className="px-2.5 py-1 border border-[#DCE4DE] rounded-[2px] text-[11.5px] cursor-pointer"
                          >
                            Toggle Role
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'payments' && (
              <div className="bg-white border border-[#DCE4DE] rounded-[4px] overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead className="bg-[#062C1E] text-white font-mono text-[11px] uppercase">
                    <tr>
                      <th className="py-3 px-4">Ref</th>
                      <th className="py-3 px-4">Student</th>
                      <th className="py-3 px-4">Item</th>
                      <th className="py-3 px-4">Amount</th>
                      <th className="py-3 px-4">Method</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF2EE]">
                    {payments.map((p) => (
                      <tr key={p.id}>
                        <td className="py-3 px-4 font-mono text-[12px]">{p.id}</td>
                        <td className="py-3 px-4">{p.userName}</td>
                        <td className="py-3 px-4">{p.itemTitle}</td>
                        <td className="py-3 px-4 font-mono font-semibold">${p.amountUsd}</td>
                        <td className="py-3 px-4 text-[12px]">{p.method}</td>
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() =>
                              updatePaymentStatus(
                                p.id,
                                p.status === 'Confirmed' ? 'Pending' : 'Confirmed',
                              )
                            }
                            className={`px-2.5 py-0.5 rounded-[2px] text-[11px] font-mono cursor-pointer ${
                              p.status === 'Confirmed'
                                ? 'bg-[#EDF5F0] text-[#0D6B48]'
                                : 'bg-amber-50 text-amber-800'
                            }`}
                          >
                            {p.status}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'events' && (
              <form
                onSubmit={handleAddEvent}
                className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 space-y-4 max-w-xl"
              >
                <h2 className="font-serif text-[26px] text-[#062C1E]">Create New Event</h2>
                <input
                  type="text"
                  required
                  value={evtTitle}
                  onChange={(e) => setEvtTitle(e.target.value)}
                  placeholder="Event Title"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                />
                <input
                  type="text"
                  required
                  value={evtDate}
                  onChange={(e) => setEvtDate(e.target.value)}
                  placeholder="Date & Time"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={evtLocation}
                    onChange={(e) => setEvtLocation(e.target.value)}
                    placeholder="Location"
                    className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                  <input
                    type="number"
                    required
                    value={evtPrice}
                    onChange={(e) => setEvtPrice(e.target.value)}
                    placeholder="Ticket Price (0 for Free)"
                    className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#062C1E] text-white px-5 py-2.5 rounded-[3px] text-[13.5px] font-medium cursor-pointer"
                >
                  Publish Event
                </button>
              </form>
            )}

            {tab === 'gallery' && (
              <form
                onSubmit={handleAddGallery}
                className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 space-y-4 max-w-xl"
              >
                <h2 className="font-serif text-[26px] text-[#062C1E]">Upload Gallery Item</h2>
                <input
                  type="text"
                  required
                  value={galTitle}
                  onChange={(e) => setGalTitle(e.target.value)}
                  placeholder="Photo / Album Title"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                />
                <textarea
                  required
                  rows={3}
                  value={galCaption}
                  onChange={(e) => setGalCaption(e.target.value)}
                  placeholder="Photo caption..."
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                />
                <button
                  type="submit"
                  className="bg-[#062C1E] text-white px-5 py-2.5 rounded-[3px] text-[13.5px] font-medium cursor-pointer"
                >
                  Add to Gallery
                </button>
              </form>
            )}

            {tab === 'notifications' && (
              <form
                onSubmit={handleSendNotif}
                className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 space-y-4 max-w-xl"
              >
                <h2 className="font-serif text-[26px] text-[#062C1E]">
                  Broadcast Notification
                </h2>
                <input
                  type="text"
                  required
                  value={notifTitle}
                  onChange={(e) => setNotifTitle(e.target.value)}
                  placeholder="Notification Title"
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                />
                <textarea
                  required
                  rows={3}
                  value={notifBody}
                  onChange={(e) => setNotifBody(e.target.value)}
                  placeholder="Announcement message for all students..."
                  className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3.5 py-2.5 text-[14px]"
                />
                <button
                  type="submit"
                  className="bg-[#062C1E] text-white px-5 py-2.5 rounded-[3px] text-[13.5px] font-medium cursor-pointer"
                >
                  Send Notification Now
                </button>
              </form>
            )}

            {tab === 'reports' && (
              <div className="bg-white border border-[#DCE4DE] rounded-[4px] p-6 space-y-4">
                <h2 className="font-serif text-[26px] text-[#062C1E]">
                  Academy Financial & Enrollment Reports
                </h2>
                <p className="text-[14px] text-[#4A5D54]">
                  Export confirmed payments, active enrollments, and student approval logs as CSV
                  for accounting and institutional audits.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-4">
                    <div className="text-[11px] font-mono uppercase text-[#4A5D54]">
                      Total Confirmed Revenue
                    </div>
                    <div className="font-serif text-[28px] text-[#0D6B48]">
                      ${totalRevenue.toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-4">
                    <div className="text-[11px] font-mono uppercase text-[#4A5D54]">
                      Total Transactions
                    </div>
                    <div className="font-serif text-[28px] text-[#062C1E]">{payments.length}</div>
                  </div>
                  <div className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-4">
                    <div className="text-[11px] font-mono uppercase text-[#4A5D54]">
                      Approved Students
                    </div>
                    <div className="font-serif text-[28px] text-[#062C1E]">
                      {users.filter((u) => u.approved).length} / {users.length}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white px-5 py-3 rounded-[3px] text-[13.5px] font-medium cursor-pointer"
                >
                  <Download className="w-4 h-4 text-emerald-300" />
                  Download Payments CSV Report
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
