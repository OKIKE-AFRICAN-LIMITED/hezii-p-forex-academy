import {
  Menu,
  X,
  Search,
  Bell,
  Sun,
  Moon,
  User,
  Shield,
  ChevronDown,
  Building2,
  Compass,
  Award,
  ShieldCheck,
  BookOpen,
  GraduationCap,
  Activity,
  Calendar,
  MapPin,
  FileText,
  Calculator,
  LayoutDashboard,
  Settings,
  Layers,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../data/academy';
import { usePlatform } from '../context/PlatformContext';
import { GlobalSearchModal } from './GlobalSearchModal';

interface NavbarProps {
  onOpenApply: (defaultTier?: string) => void;
}

interface DropdownItem {
  label: string;
  description: string;
  to: string;
  icon: typeof BookOpen;
}

interface NavGroup {
  id: string;
  label: string;
  mainTo: string;
  matchPrefixes: string[];
  items: DropdownItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'academy',
    label: 'Academy',
    mainTo: '/about',
    matchPrefixes: ['/about', '/methodology', '/results', '/verify-certificate'],
    items: [
      {
        label: 'About Us & Team',
        description: 'Our 2022 story, mission, CEO message & faculty',
        to: '/about',
        icon: Building2,
      },
      {
        label: 'Institutional Methodology',
        description: 'Our 4-pillar structure, macro & risk framework',
        to: '/methodology',
        icon: Compass,
      },
      {
        label: 'Alumni Results & FAQs',
        description: 'Audited student milestones & common questions',
        to: '/results',
        icon: Award,
      },
      {
        label: 'Certificate Verification',
        description: 'Verify any official Hezii_P credential by ID',
        to: '/verify-certificate',
        icon: ShieldCheck,
      },
    ],
  },
  {
    id: 'programs',
    label: 'Programs',
    mainTo: '/courses',
    matchPrefixes: ['/courses', '/mentorship', '/signals'],
    items: [
      {
        label: 'All Courses (43 Lessons)',
        description: 'Complete 3-level curriculum with pricing & syllabus',
        to: '/courses',
        icon: BookOpen,
      },
      {
        label: 'Beginners · Intermediate · Advanced',
        description: 'Start at Level 01 (Modules 1–4) and progress up',
        to: '/courses/beginner',
        icon: Layers,
      },
      {
        label: 'Mentorship & 1-on-1 Coaching',
        description: 'Weekly live sessions, journal audits & certificates',
        to: '/mentorship',
        icon: GraduationCap,
      },
      {
        label: 'VIP Signals Desk',
        description: 'Entry, Stop Loss, Take Profit & risk-managed alerts',
        to: '/signals',
        icon: Activity,
      },
    ],
  },
  {
    id: 'community',
    label: 'Community',
    mainTo: '/events',
    matchPrefixes: ['/events', '/campus-tour', '/blog'],
    items: [
      {
        label: 'Events & Summits',
        description: 'Upcoming events, live countdown & QR tickets',
        to: '/events',
        icon: Calendar,
      },
      {
        label: 'Campus Tour Movement',
        description: 'University tours, videos, sponsors & free passes',
        to: '/campus-tour',
        icon: MapPin,
      },
      {
        label: 'Blog & Market Insights',
        description: 'Psychology, macro updates, forex tips & news',
        to: '/blog',
        icon: FileText,
      },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Portal',
    mainTo: '/risk-desk',
    matchPrefixes: ['/risk-desk', '/dashboard', '/admin'],
    items: [
      {
        label: 'Lot & Risk Calculator',
        description: 'Exact position sizing & pip-value desk tool',
        to: '/risk-desk',
        icon: Calculator,
      },
      {
        label: 'Student Dashboard',
        description: 'Videos, Download Centre, live classes & referrals',
        to: '/dashboard',
        icon: LayoutDashboard,
      },
      {
        label: 'Admin Control Desk',
        description: 'Manage courses, payments, events & reports',
        to: '/admin',
        icon: Settings,
      },
    ],
  },
];

export function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`h-9 w-9 rounded-[4px] flex items-center justify-center border shrink-0 ${
          dark
            ? 'bg-white/5 border-white/15'
            : 'bg-[#062C1E] border-[#062C1E]'
        }`}
      >
        <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
          <path
            d="M8 9V27M8 18H16.5M16.5 9V27"
            stroke="#FAFBF9"
            strokeWidth="2.3"
            strokeLinecap="square"
          />
          <path
            d="M22.5 27V14H26.5C28.7 14 30 15.3 30 17.3C30 19.3 28.7 20.6 26.5 20.6H22.5"
            stroke="#34D399"
            strokeWidth="2.3"
            strokeLinecap="square"
          />
          <line x1="22.5" y1="8" x2="22.5" y2="11" stroke="#34D399" strokeWidth="2" />
        </svg>
      </div>
      <div className="leading-none">
        <div
          className={`text-[14px] font-bold tracking-[0.12em] uppercase ${
            dark ? 'text-white' : 'text-[#062C1E]'
          }`}
        >
          {SITE_CONFIG.shortName}
        </div>
        <div
          className={`text-[9.5px] font-mono uppercase tracking-[0.16em] mt-1 ${
            dark ? 'text-emerald-300/75' : 'text-[#4A5D54]'
          }`}
        >
          Forex Academy
        </div>
      </div>
    </div>
  );
}

export function Navbar({ onOpenApply: _onOpenApply }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktopGroup, setOpenDesktopGroup] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>('programs');
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const navRef = useRef<HTMLDivElement | null>(null);
  const { pathname } = useLocation();
  const { theme, toggleTheme, user, notifications, markAllNotificationsRead } = usePlatform();

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDesktopGroup(null);
        setNotifOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDesktopGroup(null);
        setNotifOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isGroupActive = (group: NavGroup) =>
    group.matchPrefixes.some((prefix) => pathname.startsWith(prefix));

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-40 bg-[#FAFBF9]/95 backdrop-blur-md border-b border-[#DCE4DE]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => setOpenDesktopGroup(null)}
            className="focus:outline-none shrink-0"
          >
            <BrandMark />
          </Link>

          {/* Desktop Grouped Dropdown Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {NAV_GROUPS.map((group) => {
              const isOpen = openDesktopGroup === group.id;
              const active = isGroupActive(group);

              return (
                <div
                  key={group.id}
                  className="relative"
                  onMouseEnter={() => setOpenDesktopGroup(group.id)}
                  onMouseLeave={() => setOpenDesktopGroup(null)}
                >
                  <div className="flex items-center">
                    <Link
                      to={group.mainTo}
                      onClick={() => setOpenDesktopGroup(null)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[3px] text-[13.5px] font-medium transition-colors ${
                        active || isOpen
                          ? 'text-[#062C1E] bg-[#EDF5F0] font-semibold'
                          : 'text-[#2F4239] hover:text-[#062C1E] hover:bg-[#F1F5F2]'
                      }`}
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#0D6B48]' : 'text-[#6A7D73]'
                        }`}
                      />
                    </Link>
                  </div>

                  {/* Dropdown Panel */}
                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-[320px] z-50">
                      <div className="bg-white border border-[#DCE4DE] rounded-[6px] shadow-xl p-2 space-y-1">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const itemActive = pathname === item.to;
                          return (
                            <Link
                              key={item.to}
                              to={item.to}
                              onClick={() => setOpenDesktopGroup(null)}
                              className={`flex items-start gap-3 p-2.5 rounded-[4px] transition-colors ${
                                itemActive
                                  ? 'bg-[#EDF5F0] text-[#062C1E]'
                                  : 'hover:bg-[#FAFBF9] text-[#0B1712]'
                              }`}
                            >
                              <span
                                className={`h-8 w-8 rounded-[3px] flex items-center justify-center shrink-0 mt-0.5 ${
                                  itemActive
                                    ? 'bg-[#062C1E] text-emerald-300'
                                    : 'bg-[#EDF5F0] text-[#0D6B48]'
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <div className="text-[13px] font-semibold text-[#062C1E] leading-snug">
                                  {item.label}
                                </div>
                                <div className="text-[11.5px] text-[#4A5D54] leading-snug mt-0.5">
                                  {item.description}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Direct Top-Level Contact Link */}
            <NavLink
              to="/contact"
              onClick={() => setOpenDesktopGroup(null)}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-[3px] text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#062C1E] bg-[#EDF5F0] font-semibold'
                    : 'text-[#2F4239] hover:text-[#062C1E] hover:bg-[#F1F5F2]'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Utility & Portal Actions */}
          <div className="flex items-center gap-1.5">
            {/* Global Search */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2 text-[#2F4239] hover:text-[#062C1E] hover:bg-[#EDF2EE] rounded-[3px] transition-colors cursor-pointer"
              aria-label="Search platform"
              title="Search courses, blog, events"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 text-[#2F4239] hover:text-[#062C1E] hover:bg-[#EDF2EE] rounded-[3px] transition-colors cursor-pointer"
              aria-label="Toggle dark mode"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-emerald-400" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setOpenDesktopGroup(null);
                  if (!notifOpen && unreadCount > 0) markAllNotificationsRead();
                }}
                className="relative p-2 text-[#2F4239] hover:text-[#062C1E] hover:bg-[#EDF2EE] rounded-[3px] transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#10B981]" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-[#DCE4DE] rounded-[6px] shadow-xl overflow-hidden z-50">
                  <div className="px-4 py-2.5 bg-[#062C1E] text-white flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
                    <span>Notifications</span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-emerald-300 cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-[#EDF2EE]">
                    {notifications.slice(0, 5).map((n) => (
                      <div key={n.id} className="p-3.5 space-y-0.5">
                        <div className="flex items-center justify-between text-[10.5px] font-mono text-[#0D6B48]">
                          <span className="uppercase">{n.type}</span>
                          <span className="text-[#4A5D54]">{n.date}</span>
                        </div>
                        <div className="text-[13px] font-semibold text-[#062C1E]">
                          {n.title}
                        </div>
                        <div className="text-[12px] text-[#4A5D54]">{n.message}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Portal Button */}
            <div className="hidden sm:flex items-center ml-1">
              {user ? (
                <Link
                  to={user.role === 'admin' ? '/admin' : '/dashboard'}
                  className="inline-flex items-center gap-1.5 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[12.5px] font-medium px-3.5 py-2 rounded-[3px] transition-colors"
                >
                  {user.role === 'admin' ? (
                    <Shield className="w-3.5 h-3.5 text-emerald-300" />
                  ) : (
                    <User className="w-3.5 h-3.5 text-emerald-300" />
                  )}
                  <span>{user.role === 'admin' ? 'Admin Desk' : 'Dashboard'}</span>
                </Link>
              ) : (
                <Link
                  to="/auth"
                  className="inline-flex items-center gap-1.5 bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[12.5px] font-medium px-3.5 py-2 rounded-[3px] transition-colors"
                >
                  <User className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Student Login</span>
                </Link>
              )}
            </div>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 text-[#062C1E] border border-[#DCE4DE] rounded-[3px] cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Accordion Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#DCE4DE] bg-[#FAFBF9] px-4 sm:px-6 py-4 space-y-2 max-h-[82vh] overflow-y-auto">
            {NAV_GROUPS.map((group) => {
              const expanded = openMobileGroup === group.id;
              return (
                <div
                  key={group.id}
                  className="bg-white border border-[#DCE4DE] rounded-[4px] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMobileGroup((prev) => (prev === group.id ? null : group.id))
                    }
                    className="w-full px-4 py-3 flex items-center justify-between text-[14px] font-semibold text-[#062C1E] cursor-pointer"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0D6B48] transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {expanded && (
                    <div className="border-t border-[#EDF2EE] divide-y divide-[#EDF2EE]">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-[13.5px] text-[#2F4239] hover:bg-[#FAFBF9]"
                          >
                            <Icon className="w-4 h-4 text-[#0D6B48] shrink-0" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="block bg-white border border-[#DCE4DE] rounded-[4px] px-4 py-3 text-[14px] font-semibold text-[#062C1E]"
            >
              Contact Us
            </Link>

            <div className="pt-2">
              <Link
                to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/auth'}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#062C1E] text-white text-sm font-medium py-3 rounded-[3px]"
              >
                {user
                  ? user.role === 'admin'
                    ? 'Open Admin Desk'
                    : 'Open Student Dashboard'
                  : 'Portal Sign In / Sign Up'}
              </Link>
            </div>
          </div>
        )}
      </header>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
