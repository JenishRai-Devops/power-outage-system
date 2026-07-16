import React, { useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import TechnicianTopbar from '../components/layout/TechnicianTopbar';
import { useAuth } from '../context/AuthContext';
import { useOutages } from '../context/OutageContext';
import { IoWarningOutline } from 'react-icons/io5';

export default function TechnicianLayout() {
  const { user } = useAuth();
  const { shouldFail, setShouldFail } = useOutages();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Protected route check
  if (!user) {
    return <Navigate to="/technician/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-[#F5F6FA] dark:bg-gray-950 transition-colors duration-200">
      {/* Persistent Left Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Section */}
      <div className="flex-1 flex flex-col min-w-0">
        <TechnicianTopbar onMenuToggle={() => setSidebarOpen(true)} />
        
        <main className="flex-grow p-4 md:p-6 overflow-y-auto max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Floating Developer Debug Control */}
      <div className="fixed bottom-4 left-4 z-40 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 shadow-lg flex items-center gap-2 max-w-[280px]">
        <IoWarningOutline className="w-4 h-4 text-orange-500 shrink-0" />
        <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">Force Grid Error:</span>
        <button
          onClick={() => setShouldFail(!shouldFail)}
          className={`px-2 py-0.5 rounded text-[10px] font-extrabold cursor-pointer transition-colors ${
            shouldFail 
              ? 'bg-red-650 bg-red-650 bg-red-600 text-white hover:bg-red-750' 
              : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-305'
          }`}
        >
          {shouldFail ? 'ENABLED (Error)' : 'DISABLED (OK)'}
        </button>
      </div>
    </div>
  );
}
