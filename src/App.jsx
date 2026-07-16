import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import TechnicianLayout from './layouts/TechnicianLayout';

// Public Pages
import Home from './pages/public/Home';
import ActiveOutages from './pages/public/ActiveOutages';
import About from './pages/public/About';
import Contact from './pages/public/Contact';

// Auth Page
import TechnicianLogin from './pages/auth/TechnicianLogin';

// Technician Pages
import Dashboard from './pages/technician/Dashboard';
import ReportOutage from './pages/technician/ReportOutage';
import ManageOutages from './pages/technician/ManageOutages';
import History from './pages/technician/History';
import Profile from './pages/technician/Profile';

// Context Providers
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { OutageProvider } from './context/OutageContext';

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <OutageProvider>
            <BrowserRouter>
              <Routes>
                {/* Public Portal Routes */}
                <Route path="/" element={<PublicLayout />}>
                  <Route index element={<Home />} />
                  <Route path="outages" element={<ActiveOutages />} />
                  <Route path="about" element={<About />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="technician/login" element={<TechnicianLogin />} />
                </Route>

                {/* Protected Technician Routes */}
                <Route path="/technician" element={<TechnicianLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="report" element={<ReportOutage />} />
                  <Route path="manage" element={<ManageOutages />} />
                  <Route path="history" element={<History />} />
                  <Route path="profile" element={<Profile />} />
                </Route>

                {/* Fallback Route */}
                <Route
                  path="*"
                  element={
                    <div className="min-h-screen flex items-center justify-center flex-col gap-4 bg-[#F5F6FA] dark:bg-gray-950 transition-colors">
                      <h1 className="text-4xl font-black text-gray-900 dark:text-white">404</h1>
                      <p className="text-sm text-gray-500">The grid node you requested does not exist.</p>
                      <a
                        href="/"
                        className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-all"
                      >
                        Return to Public Portal
                      </a>
                    </div>
                  }
                />
              </Routes>
            </BrowserRouter>
          </OutageProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
