import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, BookOpen, Bot, Target, FolderKanban, 
  TrendingUp, Trophy, User as UserIcon, Settings, 
  ChevronLeft, ChevronRight, Menu, X, Bell, Search, LogOut 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/common/Avatar';
import Badge from '../components/common/Badge';

export default function MainLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Close mobile sidebar on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/modules', icon: BookOpen, label: 'Modules' },
    { path: '/mentor', icon: Bot, label: 'AI Mentor' },
    { path: '/challenges', icon: Target, label: 'Challenges' },
    { path: '/projects', icon: FolderKanban, label: 'Projects' },
    { path: '/progress', icon: TrendingUp, label: 'Progress' },
    { path: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
    { path: '/profile', icon: UserIcon, label: 'Profile' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const username = user?.username || 'AlexCoder';
  const level = user?.level || 12;

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between py-6">
      <div>
        {/* Sidebar Header */}
        <div className="px-6 mb-8 flex items-center justify-between">
          <NavLink to="/dashboard" className="flex items-center gap-2 font-bold text-xl">
            <span className="text-white">Rob</span>
            {!isCollapsed && (
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Rangers</span>
            )}
          </NavLink>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all group relative ${
                    isActive
                      ? 'bg-indigo-500/15 text-indigo-400 border-l-2 border-indigo-500'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
                  }`
                }
                title={isCollapsed ? item.label : ''}
              >
                <Icon size={20} className="flex-shrink-0" />
                {!isCollapsed && <span>{item.label}</span>}
                {isCollapsed && (
                  <div className="absolute left-full ml-3 px-2 py-1 bg-slate-900 border border-white/10 rounded-md text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className="px-3 border-t border-white/5 pt-6">
        <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : 'px-3'} mb-4`}>
          <Avatar name={username} size={isCollapsed ? 'sm' : 'md'} online={true} />
          {!isCollapsed && (
            <div className="overflow-hidden">
              <h4 className="text-sm font-semibold text-white truncate">{username}</h4>
              <Badge variant="primary" className="mt-0.5 scale-90 origin-left">
                Lvl {level}
              </Badge>
            </div>
          )}
        </div>

        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-slate-400 hover:bg-rose-500/10 hover:text-rose-400 transition-all ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title={isCollapsed ? 'Logout' : ''}
        >
          <LogOut size={20} className="flex-shrink-0" />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: isCollapsed ? 80 : 256 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden md:block fixed top-0 left-0 h-screen bg-slate-900/95 backdrop-blur-xl border-r border-white/5 z-30 overflow-hidden"
      >
        {sidebarContent}
        {/* Toggle Collapse Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute top-6 -right-0 transform translate-x-[-12px] bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-white/5 p-1 rounded-full z-40 transition-colors"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </motion.aside>

      {/* Mobile Sidebar Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            {/* Drawer */}
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="md:hidden fixed top-0 left-0 w-64 h-screen bg-slate-900 z-50"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white"
              >
                <X size={20} />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Layout */}
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${
        isCollapsed ? 'md:ml-20' : 'md:ml-64'
      }`}>
        {/* Top Header */}
        <header className="sticky top-0 right-0 w-full h-16 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 z-20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 -ml-2 text-slate-400 hover:text-white"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-bold text-white md:block hidden">
              {location.pathname.substring(1).charAt(0).toUpperCase() + location.pathname.substring(2)}
            </h1>
          </div>

          <div className="flex items-center gap-6">
            {/* Search Input */}
            <div className="relative md:block hidden">
              <input
                type="text"
                placeholder="Search modules, challenges..."
                className="bg-white/5 border border-white/10 text-sm rounded-xl px-4 py-2 pl-10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 w-64 transition-all"
              />
              <Search className="absolute left-3.5 top-2.5 text-slate-500" size={16} />
            </div>

            {/* Notification Bell */}
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
            </button>

            {/* Compact User Info */}
            <div className="flex items-center gap-3">
              <Avatar name={username} size="sm" online={true} />
            </div>
          </div>
        </header>

        {/* Content Outlet */}
        <main className="flex-1 p-6 relative">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
