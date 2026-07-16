import React from 'react';
import { Link } from 'react-router-dom';
import { 
  IoFlashOutline, 
  IoBuildOutline, 
  IoCheckmarkCircleOutline, 
  IoAlertCircleOutline,
  IoArrowForwardOutline,
  IoAddCircleOutline,
  IoListOutline
} from 'react-icons/io5';
import { useOutages } from '../../context/OutageContext';
import StatCard from '../../components/outage/StatCard';
import { formatRelativeTime } from '../../utils/formatDate';

export default function Dashboard() {
  const { outages, loading } = useOutages();

  // Compute stats
  const activeCount = outages.filter(o => o.status === 'active').length;
  const inProgressCount = outages.filter(o => o.status === 'in_progress').length;
  const resolvedCount = outages.filter(o => o.status === 'resolved').length;
  const pendingCount = outages.filter(o => o.status === 'active' && !o.technician).length;

  // Recent activity logs compiled from mock updates
  const recentActivities = outages
    .slice(0, 5)
    .map((o) => {
      let activityText = '';
      let type = 'info';

      if (o.status === 'resolved') {
        activityText = `Outage ${o.id} resolved at ${o.location.village}. Grid restored.`;
        type = 'success';
      } else if (o.status === 'in_progress') {
        activityText = `Crew assigned to ${o.id} at ${o.location.village} (${o.technician?.name || 'Assigned'}).`;
        type = 'progress';
      } else if (o.status === 'maintenance') {
        activityText = `Maintenance initiated on substation ${o.id} (${o.location.village}).`;
        type = 'maintenance';
      } else {
        activityText = `New grid warning: ${o.reason} at ${o.location.village}.`;
        type = 'warning';
      }

      return {
        id: o.id,
        text: activityText,
        time: o.lastUpdated,
        type,
      };
    });

  return (
    <div className="space-y-6 text-left">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary-900 to-indigo-900 rounded-2xl p-6 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-md relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:16px_16px]" />
        <div className="space-y-1 relative z-10">
          <h2 className="text-xl font-black">Welcome Back, Dispatcher</h2>
          <p className="text-xs text-gray-300">
            Control Room Telemetry has successfully connected to 14 active grid segments.
          </p>
        </div>
        <div className="flex gap-2.5 relative z-10">
          <Link
            to="/technician/report"
            className="px-4 py-2 bg-secondary-500 hover:bg-secondary-600 text-white rounded-xl text-xs font-bold shadow transition-all hover:scale-[1.02] flex items-center gap-1.5"
          >
            <IoAddCircleOutline className="w-4.5 h-4.5" /> Report Outage
          </Link>
          <Link
            to="/technician/manage"
            className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white border border-white/10 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <IoListOutline className="w-4.5 h-4.5" /> Manage Grid
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Outages"
          value={loading ? '...' : activeCount}
          icon={IoAlertCircleOutline}
          iconBg="bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-400"
          description="Awaiting dispatch or response"
        />
        <StatCard
          title="Repairs In Progress"
          value={loading ? '...' : inProgressCount}
          icon={IoBuildOutline}
          iconBg="bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400"
          description="Crews operating in the field"
        />
        <StatCard
          title="Resolved Records"
          value={loading ? '...' : resolvedCount}
          icon={IoCheckmarkCircleOutline}
          iconBg="bg-green-50 dark:bg-green-950/20 text-green-650 dark:text-green-400"
          description="Supply restored cases"
        />
        <StatCard
          title="Unassigned Alerts"
          value={loading ? '...' : pendingCount}
          icon={IoFlashOutline}
          iconBg="bg-blue-50 dark:bg-blue-950/20 text-blue-650 dark:text-blue-400"
          description="No crew currently assigned"
        />
      </div>

      {/* Bottom Layout: Recent Activities & Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity Logs */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-5 space-y-4 transition-colors">
          <div className="border-b border-gray-100 dark:border-gray-800 pb-3 flex justify-between items-center">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">
              Recent Telemetry Logs
            </h3>
            <span className="text-[10px] text-gray-400 font-bold uppercase">Real-Time</span>
          </div>

          <div className="divide-y divide-gray-100 dark:divide-gray-850">
            {loading ? (
              <p className="text-xs text-gray-400 py-4">Compiling logs...</p>
            ) : recentActivities.length === 0 ? (
              <p className="text-xs text-gray-400 py-4">No recent activity logs.</p>
            ) : (
              recentActivities.map((act, idx) => (
                <div key={idx} className="py-3 flex justify-between gap-3 text-xs last:pb-0 first:pt-0">
                  <div className="flex gap-2.5 items-start">
                    <span
                      className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        act.type === 'success'
                          ? 'bg-green-500'
                          : act.type === 'progress'
                          ? 'bg-orange-500 animate-pulse'
                          : act.type === 'maintenance'
                          ? 'bg-blue-500'
                          : 'bg-red-500 animate-pulse'
                      }`}
                    />
                    <p className="text-gray-700 dark:text-gray-300 leading-normal font-medium">
                      {act.text}
                    </p>
                  </div>
                  <span className="text-[10px] text-gray-400 shrink-0 select-none">
                    {formatRelativeTime(act.time)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Dispatch Guidelines Card */}
        <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-5 space-y-4 flex flex-col justify-between transition-colors">
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3">
              Safety Dispatch Notice
            </h3>
            <p className="text-xs text-gray-505 dark:text-gray-400 leading-relaxed">
              Verify substation isolation before dispatching teams to line repairs. In stormy weather, high-tension lines require double-crew safety checks.
            </p>
            <p className="text-xs text-gray-505 dark:text-gray-400 leading-relaxed font-semibold">
              Emergency operations contact desk: +91-261-2400109.
            </p>
          </div>

          <Link
            to="/technician/manage"
            className="w-full flex items-center justify-center gap-1 py-2 rounded-xl bg-gray-55 dark:bg-gray-800 hover:bg-gray-100 text-xs font-bold text-gray-700 dark:text-gray-300 transition-all border border-gray-100 dark:border-transparent cursor-pointer"
          >
            Review Active Dispatches <IoArrowForwardOutline className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
