import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  IoGridOutline,
  IoAddCircleOutline,
  IoBuildOutline,
  IoTimeOutline,
  IoPersonOutline,
  IoLogOutOutline,
  IoFlash,
  IoClose
} from 'react-icons/io5';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function Sidebar({ isOpen, onClose }) {
  const { logout, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'success');
    navigate('/technician/login');
  };

  const navItems = [
    { to: '/technician', label: 'Dashboard', icon: IoGridOutline, end: true },
    { to: '/technician/report', label: 'Report Outage', icon: IoAddCircleOutline },
    { to: '/technician/manage', label: 'Manage Outages', icon: IoBuildOutline },
    { to: '/technician/history', label: 'Outage History', icon: IoTimeOutline },
    { to: '/technician/profile', label: 'Profile', icon: IoPersonOutline },
  ];

  const activeStyle = "flex items-center gap-3.5 px-4 py-3 rounded-xl bg-primary-600 dark:bg-primary-500 text-white font-bold shadow-md shadow-primary-500/10 transition-all";
  const inactiveStyle = "flex items-center gap-3.5 px-4 py-3 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/60 hover:text-primary-600 dark:hover:text-primary-400 transition-all font-semibold";

  const content = (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-150 dark:border-gray-800/80 w-64 py-6 px-4">
      {/* Brand logo / header */}
      <div className="flex items-center justify-between pb-6 border-b border-gray-100 dark:border-gray-800">
        <Link to="/" className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-primary-600 text-white shadow shadow-primary-500/30">
            <IoFlash className="w-4.5 h-4.5 text-secondary-300" />
          </div>
          <span className="text-lg font-black text-gray-900 dark:text-white">
            Power<span className="text-primary-600 dark:text-primary-400">Control</span>
          </span>
        </Link>
        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="md:hidden p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
          aria-label="Close sidebar"
        >
          <IoClose className="w-5.5 h-5.5" />
        </button>
      </div>

      {/* Technician Badge Info */}
      {user && (
        <div className="mt-5 p-4.5 rounded-xl bg-gray-50 dark:bg-gray-850 flex items-center gap-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-full border-2 border-primary-500 shrink-0"
          />
          <div className="overflow-hidden">
            <h4 className="text-xs font-bold text-gray-900 dark:text-white truncate">
              {user.name}
            </h4>
            <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">
              ID: {user.id}
            </span>
          </div>
        </div>
      )}

      {/* Nav Menu */}
      <nav className="flex-1 flex flex-col gap-1.5 mt-6">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onClose}
            className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
          >
            <item.icon className="w-5 h-5 shrink-0" />
            <span className="text-sm">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout button */}
      <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 font-bold transition-all cursor-pointer"
        >
          <IoLogOutOutline className="w-5 h-5 shrink-0" />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:block h-screen sticky top-0 shrink-0 select-none">
        {content}
      </aside>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          {/* Content */}
          <div className="relative flex h-full max-w-xs flex-col animate-slide-in-left">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
