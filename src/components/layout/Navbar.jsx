import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { IoSunnyOutline, IoMoonOutline, IoMenu, IoClose, IoFlash } from 'react-icons/io5';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/outages', label: 'Active Outages' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const activeClass = "text-primary-600 dark:text-primary-400 font-bold border-b-2 border-primary-600 dark:border-primary-400 pb-1";
  const inactiveClass = "text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-semibold";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-150/80 dark:border-gray-800/80 glass shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-xl bg-primary-600 dark:bg-primary-500 text-white shadow-md shadow-primary-500/20 group-hover:scale-105 transition-transform">
              <IoFlash className="w-5 h-5 animate-pulse text-secondary-300" />
            </div>
            <span className="text-xl font-black tracking-tight text-gray-900 dark:text-white">
              Power<span className="text-primary-600 dark:text-primary-400">Watch</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/80 transition-colors cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? <IoSunnyOutline className="w-5 h-5 text-amber-400" /> : <IoMoonOutline className="w-5 h-5 text-gray-700" />}
            </button>
            <Link
              to="/technician/login"
              className="px-4 py-2 rounded-xl text-sm font-bold bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 text-white shadow-sm transition-all hover:shadow hover:scale-[1.02]"
            >
              Technician Area
            </Link>
          </div>

          {/* Mobile hamburger & theme toggle */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-805 transition-colors"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? <IoSunnyOutline className="w-5 h-5 text-amber-400" /> : <IoMoonOutline className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Open mobile menu"
            >
              <IoMenu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Overlay and Menu) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          {/* Drawer content */}
          <div className="relative ml-auto flex h-full w-full max-w-xs flex-col bg-white dark:bg-gray-900 py-6 px-5 shadow-xl transition-all duration-300 animate-slide-in-right">
            <div className="flex items-center justify-between pb-6 border-b border-gray-100 dark:border-gray-800">
              <span className="text-lg font-black text-gray-900 dark:text-white">Menu</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-xl text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Close menu"
              >
                <IoClose className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-5 mt-6">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-bold text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-gray-100 dark:border-gray-800 my-2" />
              <Link
                to="/technician/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-xl font-bold bg-primary-600 dark:bg-primary-500 text-white shadow"
              >
                Technician Login
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
