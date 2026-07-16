import React from 'react';
import { Link } from 'react-router-dom';
import { IoFlash, IoCall, IoMail, IoTime } from 'react-icons/io5';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-150 dark:border-gray-800 text-gray-600 dark:text-gray-400 py-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary-600 dark:bg-primary-500 text-white shadow">
                <IoFlash className="w-4 h-4 text-secondary-300" />
              </div>
              <span className="text-base font-bold text-gray-900 dark:text-white">
                Power<span className="text-primary-600 dark:text-primary-400">Watch</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed">
              Official Power Outage Information System. Providing real-time updates and restoration transparency to citizens.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <span className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
              Quick Links
            </span>
            <ul className="text-xs space-y-2">
              <li>
                <Link to="/" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/outages" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Active Outages
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Emergency Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Helpline */}
          <div className="flex flex-col gap-3">
            <span className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
              Emergency Helplines
            </span>
            <ul className="text-xs space-y-2">
              <li className="flex items-center gap-2">
                <IoCall className="w-4 h-4 text-red-600 dark:text-red-500 shrink-0" />
                <span className="font-bold text-gray-800 dark:text-gray-200">1912</span>
                <span className="text-[10px] text-gray-400">(Toll Free Outage Line)</span>
              </li>
              <li className="flex items-center gap-2">
                <IoCall className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0" />
                <span>+91 261 2400100</span>
              </li>
            </ul>
          </div>

          {/* Office Contact */}
          <div className="flex flex-col gap-3">
            <span className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
              Department Support
            </span>
            <ul className="text-xs space-y-2">
              <li className="flex items-center gap-2">
                <IoMail className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0" />
                <span>support@powerwatch.gov.in</span>
              </li>
              <li className="flex items-center gap-2">
                <IoTime className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0" />
                <span>24/7 Operations Control Room</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-150 dark:border-gray-800 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 dark:text-gray-500 gap-4">
          <span>
            © {new Date().getFullYear()} PowerWatch Electricity Department. All rights reserved.
          </span>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
