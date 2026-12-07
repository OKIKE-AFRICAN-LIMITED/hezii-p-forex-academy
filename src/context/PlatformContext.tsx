import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { CURRICULUM_LEVELS, type CurriculumLevel } from '../data/academy';
import {
  INITIAL_BLOG_POSTS,
  INITIAL_CERTIFICATES,
  INITIAL_EVENTS,
  INITIAL_GALLERY,
  INITIAL_VIDEOS,
  type AcademyEvent,
  type BlogPost,
  type CertificateRecord,
  type CourseVideo,
  type GalleryItem,
} from '../data/platformData';

export interface PlatformUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'student' | 'admin';
  emailVerified: boolean;
  approved: boolean;
  joinedDate: string;
  enrolledCourses: string[];
  referralCode: string;
  referralCount: number;
  affiliateEarningsUsd: number;
}

export interface PaymentRecord {
  id: string;
  userName: string;
  userEmail: string;
  itemTitle: string;
  category: 'Course' | 'Mentorship' | 'Signals' | 'Event';
  amountUsd: number;
  method: 'Crypto (USDT/BTC)' | 'Debit Card' | 'International Payment';
  status: 'Confirmed' | 'Pending';
  date: string;
  reference: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'announcement' | 'payment' | 'event' | 'system';
}

export interface EventTicket {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventLocation: string;
  attendeeName: string;
  attendeeEmail: string;
  issuedAt: string;
  qrPayload: string;
}

export interface CheckoutItem {
  title: string;
  category: PaymentRecord['category'];
  amountUsd: number;
  subtitle?: string;
  eventId?: string;
  eventDate?: string;
  eventLocation?: string;
  courseId?: string;
}

interface PlatformContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  user: PlatformUser | null;
  users: PlatformUser[];
  courses: CurriculumLevel[];
  videos: CourseVideo[];
  blogPosts: BlogPost[];
  events: AcademyEvent[];
  gallery: GalleryItem[];
  notifications: NotificationItem[];
  payments: PaymentRecord[];
  tickets: EventTicket[];
  certificates: CertificateRecord[];
  checkoutItem: CheckoutItem | null;
  openCheckout: (item: CheckoutItem) => void;
  closeCheckout: () => void;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  loginAsDemo: (role: 'student' | 'admin') => void;
  signUp: (data: { name: string; email: string; phone: string }) => { ok: boolean; error?: string };
  logout: () => void;
  verifyEmail: () => void;
  updateProfile: (updates: Partial<Pick<PlatformUser, 'name' | 'phone' | 'email'>>) => void;
  approveStudent: (userId: string) => void;
  toggleUserRole: (userId: string) => void;
  addCourse: (course: CurriculumLevel) => void;
  addVideo: (video: Omit<CourseVideo, 'id'>) => void;
  addBlogPost: (post: Omit<BlogPost, 'id'>) => void;
  addEvent: (event: Omit<AcademyEvent, 'id'>) => void;
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  pushNotification: (n: Omit<NotificationItem, 'id' | 'date' | 'read'>) => void;
  markAllNotificationsRead: () => void;
  recordPayment: (params: {
    userName: string;
    userEmail: string;
    item: CheckoutItem;
    method: PaymentRecord['method'];
  }) => { payment: PaymentRecord; ticket?: EventTicket };
  updatePaymentStatus: (paymentId: string, status: PaymentRecord['status']) => void;
  issueFreeEventTicket: (event: AcademyEvent, attendeeName: string, attendeeEmail: string) => EventTicket;
}

const INITIAL_USERS: PlatformUser[] = [
  {
    id: 'usr-student-1',
    name: 'Tunde Adeyemi',
    email: 'student@heziipforex.com',
    phone: '09122788888',
    role: 'student',
    emailVerified: true,
    approved: true,
    joinedDate: '2026-09-12',
    enrolledCourses: ['beginner', 'intermediate', 'advanced'],
    referralCode: 'HEZII-TUNDE24',
    referralCount: 7,
    affiliateEarningsUsd: 315,
  },
  {
    id: 'usr-student-2',
    name: 'Chisom Nwosu',
    email: 'chisom@student.ng',
    phone: '08034451120',
    role: 'student',
    emailVerified: true,
    approved: false,
    joinedDate: '2026-12-04',
    enrolledCourses: ['beginner'],
    referralCode: 'HEZII-CHISOM09',
    referralCount: 2,
    affiliateEarningsUsd: 60,
  },
  {
    id: 'usr-admin-1',
    name: 'Hezii_P Admin Desk',
    email: 'admin@heziipforex.com',
    phone: '09122788888',
    role: 'admin',
    emailVerified: true,
    approved: true,
    joinedDate: '2022-01-10',
    enrolledCourses: ['beginner', 'intermediate', 'advanced'],
    referralCode: 'HEZII-HQ',
    referralCount: 42,
    affiliateEarningsUsd: 0,
  },
];

const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'PAY-9041',
    userName: 'Tunde Adeyemi',
    userEmail: 'student@heziipforex.com',
    itemTitle: 'Executive Cohort Mentorship',
    category: 'Mentorship',
    amountUsd: 599,
    method: 'Crypto (USDT/BTC)',
    status: 'Confirmed',
    date: '2026-11-28',
    reference: 'USDT-TRC20-88412A',
  },
  {
    id: 'PAY-9042',
    userName: 'Chisom Nwosu',
    userEmail: 'chisom@student.ng',
    itemTitle: 'Beginners Level Courses',
    category: 'Course',
    amountUsd: 149,
    method: 'Debit Card',
    status: 'Confirmed',
    date: '2026-12-04',
    reference: 'CARD-NG-771904',
  },
  {
    id: 'PAY-9043',
    userName: 'Daniel K. Mensah',
    userEmail: 'daniel.k@londonfx.co.uk',
    itemTitle: 'Quarterly Institutional Signals Pass',
    category: 'Signals',
    amountUsd: 149,
    method: 'International Payment',
    status: 'Pending',
    date: '2026-12-06',
    reference: 'INTL-WIRE-33109',
  },
];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'nt-1',
    title: 'Sunday Institutional Macro Brief Live',
    message: 'DXY, EUR/USD, and Spot Gold weekly outlook is live inside your Student Dashboard.',
    date: '2h ago',
    read: false,
    type: 'announcement',
  },
  {
    id: 'nt-2',
    title: 'UNILAG Campus Tour Registration Open',
    message: 'Reserve your free QR-coded seat for February 6, 2027 at J.F. Ade Ajayi Auditorium.',
    date: '1d ago',
    read: false,
    type: 'event',
  },
  {
    id: 'nt-3',
    title: 'Module 09 Prop-Firm Blueprint Updated',
    message: 'New drawdown recovery sheet added to the Download Centre.',
    date: '3d ago',
    read: true,
    type: 'system',
  },
];

const INITIAL_TICKETS: EventTicket[] = [
  {
    id: 'TKT-HZP-2027-0104',
    eventId: 'evt-lagos-summit',
    eventTitle: 'Hezii_P Institutional Trading Summit 2027',
    eventDate: 'January 24, 2027 · 10:00 AM WAT',
    eventLocation: 'Landmark Event Centre, Victoria Island, Lagos',
    attendeeName: 'Tunde Adeyemi',
    attendeeEmail: 'student@heziipforex.com',
    issuedAt: '2026-12-01',
    qrPayload: 'HEZIIP|TKT-HZP-2027-0104|evt-lagos-summit|student@heziipforex.com',
  },
];

const PlatformContext = createContext<PlatformContextValue | null>(null);

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function PlatformProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    loadState<'light' | 'dark'>('hezii_theme_v1', 'light'),
  );
  const [users, setUsers] = useState<PlatformUser[]>(() =>
    loadState('hezii_users_v1', INITIAL_USERS),
  );
  const [user, setUser] = useState<PlatformUser | null>(() =>
    loadState<PlatformUser | null>('hezii_active_user_v1', null),
  );
  const [courses, setCourses] = useState<CurriculumLevel[]>(() =>
    loadState('hezii_courses_v1', CURRICULUM_LEVELS),
  );
  const [videos, setVideos] = useState<CourseVideo[]>(() =>
    loadState('hezii_videos_v1', INITIAL_VIDEOS),
  );
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() =>
    loadState('hezii_blog_v1', INITIAL_BLOG_POSTS),
  );
  const [events, setEvents] = useState<AcademyEvent[]>(() =>
    loadState('hezii_events_v1', INITIAL_EVENTS),
  );
  const [gallery, setGallery] = useState<GalleryItem[]>(() =>
    loadState('hezii_gallery_v1', INITIAL_GALLERY),
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    loadState('hezii_notifications_v1', INITIAL_NOTIFICATIONS),
  );
  const [payments, setPayments] = useState<PaymentRecord[]>(() =>
    loadState('hezii_payments_v1', INITIAL_PAYMENTS),
  );
  const [tickets, setTickets] = useState<EventTicket[]>(() =>
    loadState('hezii_tickets_v1', INITIAL_TICKETS),
  );
  const [certificates] = useState<CertificateRecord[]>(INITIAL_CERTIFICATES);
  const [checkoutItem, setCheckoutItem] = useState<CheckoutItem | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('hezii_theme_v1', JSON.stringify(theme));
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem('hezii_users_v1', JSON.stringify(users));
      window.localStorage.setItem('hezii_active_user_v1', JSON.stringify(user));
      window.localStorage.setItem('hezii_courses_v1', JSON.stringify(courses));
      window.localStorage.setItem('hezii_videos_v1', JSON.stringify(videos));
      window.localStorage.setItem('hezii_blog_v1', JSON.stringify(blogPosts));
      window.localStorage.setItem('hezii_events_v1', JSON.stringify(events));
      window.localStorage.setItem('hezii_gallery_v1', JSON.stringify(gallery));
      window.localStorage.setItem('hezii_notifications_v1', JSON.stringify(notifications));
      window.localStorage.setItem('hezii_payments_v1', JSON.stringify(payments));
      window.localStorage.setItem('hezii_tickets_v1', JSON.stringify(tickets));
    } catch {
      // ignore
    }
  }, [users, user, courses, videos, blogPosts, events, gallery, notifications, payments, tickets]);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  const login = (email: string, _password: string) => {
    const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!found) {
      return {
        ok: false,
        error: 'Account not found. Sign up or use one of the quick demo logins below.',
      };
    }
    setUser(found);
    return { ok: true };
  };

  const loginAsDemo = (role: 'student' | 'admin') => {
    const found = users.find((u) => u.role === role) ?? INITIAL_USERS[role === 'admin' ? 2 : 0];
    setUser(found);
  };

  const signUp = (data: { name: string; email: string; phone: string }) => {
    const exists = users.some(
      (u) => u.email.toLowerCase() === data.email.trim().toLowerCase(),
    );
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser: PlatformUser = {
      id: `usr-${Date.now()}`,
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone.trim(),
      role: 'student',
      emailVerified: false,
      approved: false,
      joinedDate: new Date().toISOString().slice(0, 10),
      enrolledCourses: ['beginner'],
      referralCode: `HEZII-${data.name.trim().slice(0, 4).toUpperCase()}${Math.floor(10 + Math.random() * 89)}`,
      referralCount: 0,
      affiliateEarningsUsd: 0,
    };
    setUsers((prev) => [newUser, ...prev]);
    setUser(newUser);
    return { ok: true };
  };

  const logout = () => setUser(null);

  const verifyEmail = () => {
    if (!user) return;
    const updated = { ...user, emailVerified: true };
    setUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
  };

  const updateProfile = (updates: Partial<Pick<PlatformUser, 'name' | 'phone' | 'email'>>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
  };

  const approveStudent = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, approved: true } : u)),
    );
    if (user?.id === userId) {
      setUser((prev) => (prev ? { ...prev, approved: true } : null));
    }
  };

  const toggleUserRole = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, role: u.role === 'admin' ? 'student' : 'admin' } : u,
      ),
    );
  };

  const addCourse = (course: CurriculumLevel) => {
    setCourses((prev) => [...prev, course]);
  };

  const addVideo = (video: Omit<CourseVideo, 'id'>) => {
    setVideos((prev) => [{ ...video, id: `vid-${Date.now()}` }, ...prev]);
  };

  const addBlogPost = (post: Omit<BlogPost, 'id'>) => {
    setBlogPosts((prev) => [{ ...post, id: `blog-${Date.now()}` }, ...prev]);
  };

  const addEvent = (event: Omit<AcademyEvent, 'id'>) => {
    setEvents((prev) => [{ ...event, id: `evt-${Date.now()}` }, ...prev]);
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    setGallery((prev) => [{ ...item, id: `gal-${Date.now()}` }, ...prev]);
  };

  const pushNotification = (n: Omit<NotificationItem, 'id' | 'date' | 'read'>) => {
    setNotifications((prev) => [
      { ...n, id: `nt-${Date.now()}`, date: 'Just now', read: false },
      ...prev,
    ]);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const recordPayment = ({
    userName,
    userEmail,
    item,
    method,
  }: {
    userName: string;
    userEmail: string;
    item: CheckoutItem;
    method: PaymentRecord['method'];
  }) => {
    const id = `PAY-${Math.floor(1000 + Math.random() * 9000)}`;
    const reference = `${method.startsWith('Crypto') ? 'CRYPTO' : method.startsWith('Debit') ? 'CARD' : 'INTL'}-${Math.floor(100000 + Math.random() * 900000)}`;
    const payment: PaymentRecord = {
      id,
      userName,
      userEmail,
      itemTitle: item.title,
      category: item.category,
      amountUsd: item.amountUsd,
      method,
      status: 'Confirmed',
      date: new Date().toISOString().slice(0, 10),
      reference,
    };
    setPayments((prev) => [payment, ...prev]);

    let ticket: EventTicket | undefined;
    if (item.category === 'Event' && item.eventId) {
      const ticketId = `TKT-HZP-${Math.floor(100000 + Math.random() * 900000)}`;
      ticket = {
        id: ticketId,
        eventId: item.eventId,
        eventTitle: item.title,
        eventDate: item.eventDate ?? 'Upcoming Event',
        eventLocation: item.eventLocation ?? 'Hezii_P Venue',
        attendeeName: userName,
        attendeeEmail: userEmail,
        issuedAt: new Date().toISOString().slice(0, 10),
        qrPayload: `HEZIIP|${ticketId}|${item.eventId}|${userEmail}`,
      };
      setTickets((prev) => [ticket!, ...prev]);
    }

    pushNotification({
      title: `Payment Confirmed (${id})`,
      message: `${item.title} ($${item.amountUsd}) confirmed via ${method}. Ref: ${reference}.`,
      type: 'payment',
    });

    return { payment, ticket };
  };

  const updatePaymentStatus = (paymentId: string, status: PaymentRecord['status']) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === paymentId ? { ...p, status } : p)),
    );
  };

  const issueFreeEventTicket = (
    event: AcademyEvent,
    attendeeName: string,
    attendeeEmail: string,
  ) => {
    const ticketId = `TKT-HZP-${Math.floor(100000 + Math.random() * 900000)}`;
    const ticket: EventTicket = {
      id: ticketId,
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.date,
      eventLocation: event.location,
      attendeeName,
      attendeeEmail,
      issuedAt: new Date().toISOString().slice(0, 10),
      qrPayload: `HEZIIP|${ticketId}|${event.id}|${attendeeEmail}`,
    };
    setTickets((prev) => [ticket, ...prev]);
    pushNotification({
      title: `Event Ticket Issued (${ticketId})`,
      message: `Your QR attendance pass for ${event.title} is ready.`,
      type: 'event',
    });
    return ticket;
  };

  return (
    <PlatformContext.Provider
      value={{
        theme,
        toggleTheme,
        user,
        users,
        courses,
        videos,
        blogPosts,
        events,
        gallery,
        notifications,
        payments,
        tickets,
        certificates,
        checkoutItem,
        openCheckout: (item) => setCheckoutItem(item),
        closeCheckout: () => setCheckoutItem(null),
        login,
        loginAsDemo,
        signUp,
        logout,
        verifyEmail,
        updateProfile,
        approveStudent,
        toggleUserRole,
        addCourse,
        addVideo,
        addBlogPost,
        addEvent,
        addGalleryItem,
        pushNotification,
        markAllNotificationsRead,
        recordPayment,
        updatePaymentStatus,
        issueFreeEventTicket,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
