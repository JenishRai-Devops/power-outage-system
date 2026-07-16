import React from 'react';
import { Link } from 'react-router-dom';
import { IoFlash, IoHome, IoBuild, IoArrowForwardOutline, IoShieldCheckmarkOutline, IoSyncOutline } from 'react-icons/io5';
import { useOutages } from '../../context/OutageContext';
import StatCard from '../../components/outage/StatCard';
import { CardSkeleton } from '../../components/common/Loader';
import OutageCard from '../../components/outage/OutageCard';

export default function Home() {
  const { outages, loading } = useOutages();


  // Compute live grid stats
  const activeCount = outages.filter(o => o.status === 'active').length;
  const progressCount = outages.filter(o => o.status === 'in_progress').length;
  const maintenanceCount = outages.filter(o => o.status === 'maintenance').length;
  const resolvedToday = outages.filter(o => o.status === 'resolved').length;
  const totalActive = activeCount + progressCount + maintenanceCount;

  const totalAffected = outages
    .filter(o => o.status !== 'resolved')
    .reduce((sum, o) => sum + o.affectedHouseholds, 0);

  // Take the 3 most recently updated active outages to show as "recent updates"
  const recentOutages = outages
    .filter(o => o.status !== 'resolved')
    .slice(0, 3);

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-950 text-white py-16 lg:py-24">
        {/* Decorative Grid Patterns */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-500/10 border border-secondary-500/20 text-secondary-400 text-xs font-bold animate-pulse">
              <IoFlash className="w-4 h-4" /> Live Grid Telemetry Dashboard
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Check Live Electricity <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-400 via-amber-300 to-yellow-200">
                Outage Updates
              </span>
            </h1>
            
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Stay informed with real-time restoration details, scheduled maintenance, and direct reports from our field crews. Search by area to check expected restoration times instantly—no phone calls required.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/outages"
                className="px-6 py-3 rounded-xl font-bold bg-primary-650 bg-primary-600 hover:bg-primary-700 text-white shadow-lg shadow-primary-500/20 transition-all hover:scale-[1.02] flex items-center gap-2 cursor-pointer"
              >
                View Active Outages <IoArrowForwardOutline className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 rounded-xl font-bold border border-gray-500 hover:border-white hover:bg-white/5 text-gray-200 hover:text-white transition-all"
              >
                Report Emergency
              </Link>
            </div>
          </div>

          {/* SVG Illustration Column */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <svg
              className="w-full max-w-[400px] h-auto drop-shadow-2xl text-primary-400"
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Ground line */}
              <line x1="20" y1="350" x2="380" y2="350" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="opacity-30" />
              
              {/* Transmission Tower */}
              <path
                d="M170 350 L190 80 M230 350 L210 80 M180 200 L220 200 M175 270 L225 270 M190 80 L210 80 M200 80 L200 50"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                className="text-primary-300"
              />
              <path
                d="M150 140 L250 140 M140 220 L260 220"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                className="text-primary-300"
              />
              {/* Crossed bracings */}
              <path
                d="M175 270 L210 200 M225 270 L190 200 M183 200 L205 140 M217 200 L195 140 M193 140 L200 80 M207 140 L200 80"
                stroke="currentColor"
                strokeWidth="2"
                className="opacity-70"
              />

              {/* Ceramic Insulators */}
              <circle cx="150" cy="155" r="5" fill="currentColor" className="text-secondary-400" />
              <circle cx="250" cy="155" r="5" fill="currentColor" className="text-secondary-400" />
              <circle cx="140" cy="235" r="5" fill="currentColor" className="text-secondary-400" />
              <circle cx="260" cy="235" r="5" fill="currentColor" className="text-secondary-400" />

              {/* Power Wires */}
              <path d="M20 150 Q150 200 250 220" stroke="currentColor" strokeWidth="1.5" className="opacity-40" />
              <path d="M140 220 Q260 250 380 230" stroke="currentColor" strokeWidth="1.5" className="opacity-40" />
              <path d="M150 140 Q250 120 380 100" stroke="currentColor" strokeWidth="1.5" className="opacity-40" />

              {/* Lightning Bolt (Electricity) */}
              <path
                d="M260 50 L230 110 L270 110 L235 180"
                stroke="#F59E0B"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-pulse"
              />

              {/* Radiating signals */}
              <circle cx="200" cy="50" r="10" stroke="currentColor" strokeWidth="2" className="opacity-40 animate-ping" />
            </svg>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Active Outages"
            value={loading ? '...' : totalActive}
            icon={IoFlash}
            iconBg="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400"
            description="Actively being addressed"
          />
          <StatCard
            title="Repairs In Progress"
            value={loading ? '...' : progressCount}
            icon={IoBuild}
            iconBg="bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400"
            description="Field crews dispatched"
          />
          <StatCard
            title="Scheduled Maintenance"
            value={loading ? '...' : maintenanceCount}
            icon={IoSyncOutline}
            iconBg="bg-blue-50 dark:bg-blue-950/25 text-blue-600 dark:text-blue-400"
            description="Preventative grid works"
          />
          <StatCard
            title="Restored Today"
            value={loading ? '...' : resolvedToday}
            icon={IoShieldCheckmarkOutline}
            iconBg="bg-green-50 dark:bg-green-950/20 text-green-600 dark:text-green-400"
            description="Supply restored in past 24h"
          />
        </div>
      </section>

      {/* Grid Highlights (Most Recent Updates) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between border-b border-gray-150 dark:border-gray-800 pb-3">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">
              Recent Telemetry Alerts
            </h2>
            <p className="text-xs text-gray-505 dark:text-gray-400 mt-0.5">
              Live updates from active crews across the territory
            </p>
          </div>
          <Link
            to="/outages"
            className="text-xs font-bold text-primary-650 hover:text-primary-750 dark:text-primary-400 flex items-center gap-1 hover:underline"
          >
            All Live Updates <IoArrowForwardOutline className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CardSkeleton count={3} />
          </div>
        ) : recentOutages.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-2xl">
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
              No active power outages reported on the grid right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentOutages.map((o) => (
              <OutageCard key={o.id} outage={o} />
            ))}
          </div>
        )}
      </section>

      {/* Emergency Contact Quick Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-lg font-extrabold text-red-900 dark:text-red-300">
              Reporting a Snapped Wire or Life-Threatening Situation?
            </h3>
            <p className="text-xs text-red-750 dark:text-red-400 max-w-2xl leading-relaxed">
              If you witness tree branches on high-tension wires, a blown transformer firing, or electric poles crashed, do not get close. Keep a distance of at least 10 meters and dial the emergency line immediately.
            </p>
          </div>
          <a
            href="tel:1912"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-550/20 transition-all hover:scale-[1.02] shrink-0 text-sm cursor-pointer"
          >
            <IoFlash className="w-4 h-4 text-amber-300 animate-bounce" /> Call Support (1912)
          </a>
        </div>
      </section>
    </div>
  );
}
