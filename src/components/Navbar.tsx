import React, { useState, useRef, useEffect } from 'react';
import {
  BookOpen,
  Users,
  Calendar,
  MessageSquareText,
  Layers,
  Timer,
  Plus,
  Search,
  Flame,
  GraduationCap,
  Award,
  LogOut,
  ChevronDown,
  UserCircle2
} from 'lucide-react';
import { UserProfile, CourseCode } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedCourse: CourseCode | 'ALL';
  setSelectedCourse: (course: CourseCode | 'ALL') => void;
  user: UserProfile;
  onOpenCreate: () => void;
  onOpenSearch: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedCourse,
  setSelectedCourse,
  user,
  onOpenCreate,
  onOpenSearch,
  onLogout
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);
  const navItems = [
    { id: 'notes', label: 'Study Notes & AI', icon: BookOpen },
    { id: 'groups', label: 'Study Groups', icon: Users },
    { id: 'booking', label: 'Book Tutoring', icon: Calendar },
    { id: 'chat', label: 'Live Chat & AI Tutor', icon: MessageSquareText },
    { id: 'flashcards', label: 'AI Flashcards', icon: Layers },
    { id: 'focus', label: 'Focus Timer', icon: Timer }
  ];

  const courses: { code: CourseCode | 'ALL'; label: string }[] = [
    { code: 'ALL', label: 'All Subjects' },
    { code: 'CS101', label: 'CS 101' },
    { code: 'BIO202', label: 'BIO 202' },
    { code: 'MATH301', label: 'MATH 301' },
    { code: 'PHYS150', label: 'PHYS 150' },
    { code: 'ECON110', label: 'ECON 110' },
    { code: 'ENG204', label: 'ENG 204' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">

          {/* Brand Logo */}
          <div className="flex items-center gap-3 shrink-0 cursor-pointer" onClick={() => setActiveTab('notes')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-sky-400 p-0.5 shadow-md shadow-indigo-500/20">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white font-sans">
                  Study<span className="text-indigo-400">Hub</span>
                </span>
                <span className="text-[10px] uppercase font-semibold tracking-wider px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Academic
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Collaborative Student Network</p>
            </div>
          </div>

          {/* Quick Search Button */}
          <button
            onClick={onOpenSearch}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-400 text-sm border border-slate-700/60 transition-colors w-48 lg:w-64"
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate">Search notes, groups, tutors...</span>
            <kbd className="ml-auto hidden lg:inline-block text-[10px] bg-slate-900 px-1.5 py-0.5 rounded border border-slate-700 text-slate-400 font-mono">
              ⌘K
            </kbd>
          </button>

          {/* Right User Stats & Actions */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Streak Counter */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium" title="Current Daily Study Streak">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500/20" />
              <span>{user.streakDays} Day Streak</span>
            </div>

            {/* XP Badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium" title="Academic XP Earned">
              <Award className="w-4 h-4 text-indigo-400" />
              <span>{user.xpPoints} XP</span>
            </div>

            {/* Quick Action Button */}
            <button
              onClick={onOpenCreate}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all shadow-md shadow-indigo-600/20"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Create</span>
            </button>

            {/* User Avatar + Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                id="profile-menu-btn"
                onClick={() => setShowProfileMenu(p => !p)}
                className="flex items-center gap-1.5 rounded-full focus:outline-none group"
                title={`${user.name} (${user.major})`}
              >
                <div className="relative">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-500/40 group-hover:ring-indigo-400 transition-all"
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-900"></span>
                </div>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Dropdown */}
              {showProfileMenu && (
                <div
                  className="absolute right-0 top-full mt-3 w-64 rounded-2xl bg-slate-900 border border-slate-700/60 shadow-2xl shadow-black/40 overflow-hidden z-50"
                  style={{ backdropFilter: 'blur(20px)' }}
                >
                  {/* User info header */}
                  <div className="p-4 border-b border-slate-800">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} alt={user.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-indigo-500/40" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                        <p className="text-xs text-slate-400 truncate">{user.email}</p>
                        <p className="text-xs text-indigo-400 mt-0.5">{user.university} · {user.year}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <div className="flex-1 rounded-lg bg-amber-500/10 border border-amber-500/20 px-2.5 py-1.5 text-center">
                        <p className="text-xs font-bold text-amber-400">{user.streakDays}</p>
                        <p className="text-[10px] text-slate-500">Day Streak</p>
                      </div>
                      <div className="flex-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1.5 text-center">
                        <p className="text-xs font-bold text-indigo-400">{user.xpPoints.toLocaleString()}</p>
                        <p className="text-[10px] text-slate-500">XP Points</p>
                      </div>
                      <div className="flex-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1.5 text-center">
                        <p className="text-xs font-bold text-emerald-400">{user.totalStudyHours}h</p>
                        <p className="text-[10px] text-slate-500">Study Time</p>
                      </div>
                    </div>
                  </div>

                  {/* Menu items */}
                  <div className="p-2">
                    <button
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-all text-sm"
                      onClick={() => setShowProfileMenu(false)}
                    >
                      <UserCircle2 className="w-4 h-4" />
                      View Profile
                    </button>

                    <div className="border-t border-slate-800 my-1.5" />

                    <button
                      id="logout-btn"
                      onClick={() => {
                        setShowProfileMenu(false);
                        onLogout();
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all text-sm font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      Log Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Course Filter Bar */}
        <div className="flex items-center justify-between py-2 border-t border-slate-800/80 overflow-x-auto no-scrollbar gap-2">
          {/* Main Navigation Tabs */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${isActive
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.id === 'notes' && (
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Subject Pills */}
          <div className="hidden xl:flex items-center gap-1.5 border-l border-slate-800 pl-3">
            <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mr-1">Filter:</span>
            {courses.map((c) => (
              <button
                key={c.code}
                onClick={() => setSelectedCourse(c.code)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${selectedCourse === c.code
                  ? 'bg-slate-700 text-white font-semibold shadow-inner'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

      </div>
    </header>
  );
};
