import React from 'react';
import { 
  IoLocationOutline, 
  IoHomeOutline, 
  IoTimeOutline, 
  IoPersonOutline, 
  IoSyncOutline 
} from 'react-icons/io5';
import StatusBadge from '../common/StatusBadge';
import { formatRelativeTime, formatFullDateTime } from '../../utils/formatDate';

export default function OutageCard({ outage }) {
  const {
    location,
    reason,
    status,
    affectedHouseholds,
    reportedAt,
    lastUpdated,
    estimatedRestoration,
    technician,
    notes,
  } = outage;

  const fullLocationString = `${location.line1}, ${location.village}, ${location.city}, ${location.state} - ${location.pincode}`;

  const isResolved = status === 'resolved';

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-5 shadow-sm hover:shadow-md hover:scale-[1.01] hover:border-primary-500/20 dark:hover:border-primary-500/30 transition-all duration-200 flex flex-col gap-4">
      {/* Top row: Status Badge & Affected Households */}
      <div className="flex items-center justify-between gap-2">
        <StatusBadge status={status} />
        <span className="flex items-center gap-1 text-[11px] font-bold text-gray-500 dark:text-gray-400">
          <IoHomeOutline className="w-3.5 h-3.5" />
          <span>{affectedHouseholds} homes</span>
        </span>
      </div>

      {/* Middle section: Reason and Location */}
      <div className="space-y-2 flex-grow">
        <h4 className="text-sm font-extrabold text-gray-900 dark:text-white leading-snug">
          {reason}
        </h4>
        
        <p className="flex items-start gap-1.5 text-xs text-gray-600 dark:text-gray-400 leading-normal">
          <IoLocationOutline className="w-4 h-4 text-primary-550 dark:text-primary-400 shrink-0 mt-0.5" />
          <span className="line-clamp-2" title={fullLocationString}>
            {location.line1}, {location.village}, {location.city}
          </span>
        </p>
      </div>

      {/* Timeline Section */}
      <div className="border-t border-gray-100 dark:border-gray-800/80 pt-3.5 space-y-2 text-xs">
        <div className="flex items-center justify-between text-gray-650 dark:text-gray-400">
          <span className="flex items-center gap-1.5">
            <IoTimeOutline className="w-4 h-4 text-gray-400" />
            <span>{isResolved ? 'Restored At:' : 'Est. Restoration:'}</span>
          </span>
          <span className={`font-bold ${isResolved ? 'text-green-600 dark:text-green-400' : 'text-gray-800 dark:text-gray-200'}`}>
            {formatFullDateTime(estimatedRestoration)}
          </span>
        </div>

        {/* Technician info */}
        {technician && (
          <div className="flex items-center justify-between text-gray-650 dark:text-gray-400">
            <span className="flex items-center gap-1.5">
              <IoPersonOutline className="w-4 h-4 text-gray-400" />
              <span>Assigned Tech:</span>
            </span>
            <span className="font-semibold text-gray-700 dark:text-gray-300">
              {technician.name}
            </span>
          </div>
        )}

        {notes && (
          <p className="text-[11px] text-gray-500 italic dark:text-gray-400 border-l-2 border-gray-200 dark:border-gray-700 pl-2 mt-1.5 line-clamp-1">
            "{notes}"
          </p>
        )}
      </div>

      {/* Bottom row: Relative updated timer */}
      <div className="flex items-center justify-between text-[10px] text-gray-400 dark:text-gray-500 border-t border-gray-100 dark:border-gray-800/60 pt-3">
        <span className="flex items-center gap-1">
          <IoSyncOutline className="w-3 h-3 animate-spin-slow" />
          <span>Updated {formatRelativeTime(lastUpdated)}</span>
        </span>
        <span>ID: {outage.id}</span>
      </div>
    </div>
  );
}
