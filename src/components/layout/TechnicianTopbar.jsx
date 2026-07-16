import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  IoMenu,
  IoNotificationsOutline,
  IoSunnyOutline,
  IoMoonOutline,
  IoChevronDown,
  IoPersonOutline,
  IoLogOutOutline,
  IoFlashOutline
} from 'react-icons/io5';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';

export default function TechnicianTopbar({ onMenuToggle }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Dropdowns state
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Refs for closing outside
  const notifRef = useRef();
  const profileRef = useRef();

  const mockNotifications = [
    { id: 1, title: 'New Outage Alert', desc: 'Wire snapped reported near Bopal Crossing.', time: '5m ago', read: false },
    { id: 2, title: 'Delay Warning', desc: 'Crew at Ankleshwar GIDC reported delay in pole replacement.', time: '30m ago', read: false },
    { id: 3, title: 'Resolved System Log', desc: 'Vikas Nagar Transformer marked as restored.', time: '2h ago', read: true }
  ];

  const unreadCount = mockNotifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'success');
    navigate('/technician/login');
  };

  return (
    <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-150 dark:border-gray-800/80 px-4 md:px-6 flex items-center justify-between sticky top-0 z-30 transition-colors">
      {/* Mobile Sidebar Toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="md:hidden p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-55 hover:bg-gray-100 dark:hover:bg-gray-800"
          aria-label="Open sidebar menu"
        >
          <IoMenu className="w-6 h-6" />
        </button>
        <h1 className="text-base font-bold text-gray-800 dark:text-white hidden sm:block">
          Control Center Dashboard
        </h1>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Dark Mode toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer border border-gray-100 dark:border-transparent"
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? <IoSunnyOutline className="w-5 h-5 text-amber-400" /> : <IoMoonOutline className="w-5 h-5" />}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer border border-gray-100 dark:border-transparent relative"
            aria-label="View notifications"
          >
            <IoNotificationsOutline className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-650 bg-red-600 text-[10px] text-white font-bold rounded-full flex items-center justify-center animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-xl py-2 z-50 animate-fade-in">
              <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                <span className="text-xs font-bold text-gray-900 dark:text-white">Telemetry Alerts</span>
                <span className="text-[10px] font-bold text-primary-600 cursor-pointer">Mark all read</span>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {mockNotifications.map((n) => (
                  <div
                    key={n.id}
                    className={`px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-850 flex flex-col gap-0.5 border-b border-gray-100 dark:border-gray-800/40 last:border-0 ${
                      !n.read ? 'bg-primary-50/20 dark:bg-primary-950/10' : ''
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-gray-800 dark:text-gray-100">{n.title}</span>
                      <span className="text-[9px] text-gray-400">{n.time}</span>
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-normal">
                      {n.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        {user && (
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 p-1.5 rounded-xl border border-gray-100 dark:border-gray-800/80 hover:bg-gray-50 dark:hover:bg-gray-850 cursor-pointer text-left transition-colors"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full border border-primary-500 shrink-0"
              />
              <span className="text-xs font-bold text-gray-700 dark:text-gray-200 hidden md:block">
                {user.name}
              </span>
              <IoChevronDown className="w-3.5 h-3.5 text-gray-400 hidden md:block" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-xl py-2 z-50 animate-fade-in">
                <Link
                  to="/technician/profile"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-850 font-semibold"
                >
                  <IoPersonOutline className="w-4 h-4 text-gray-500" />
                  My Profile
                </Link>
                <Link
                  to="/"
                  className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-850 font-semibold border-b border-gray-100 dark:border-gray-800/60"
                >
                  <IoFlashOutline className="w-4 h-4 text-gray-500" />
                  Public Portal
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left flex items-center gap-2.5 px-4 py-2.5 text-xs text-red-655 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 font-bold"
                >
                  <IoLogOutOutline className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
