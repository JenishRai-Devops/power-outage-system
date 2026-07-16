import React from 'react';
import { STATUS_CONFIG, REASON_CONFIG } from '../../utils/statusConfig';
import { IoCloseOutline } from 'react-icons/io5';

export default function FilterPanel({
  selectedStatuses,
  onStatusToggle,
  selectedReasons,
  onReasonToggle,
  onClearAll,
}) {
  const activeFiltersCount = selectedStatuses.length + selectedReasons.length;

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-5 space-y-5 transition-colors">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white">
          Filter Updates
        </h3>
        {activeFiltersCount > 0 && (
          <button
            onClick={onClearAll}
            className="flex items-center gap-1 text-xs font-bold text-red-650 hover:text-red-750 dark:text-red-400 cursor-pointer"
          >
            <IoCloseOutline className="w-4 h-4" />
            Clear ({activeFiltersCount})
          </button>
        )}
      </div>

      {/* Status Filter */}
      <div className="space-y-2.5">
        <span className="text-[10px] font-bold text-gray-400 dark:text-gray-505 uppercase tracking-wider">
          Outage Status
        </span>
        <div className="flex flex-wrap gap-2">
          {Object.entries(STATUS_CONFIG).map(([key, config]) => {
            const isSelected = selectedStatuses.includes(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => onStatusToggle(key)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? `${config.badgeBg} ${config.badgeText} ${config.badgeBorder} scale-[1.02] shadow-sm`
                    : 'bg-transparent border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-450 hover:bg-gray-50 dark:hover:bg-gray-850'
                }`}
              >
                {config.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reason Filter */}
      <div className="space-y-2.5">
        <span className="text-[10px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
          Root Cause
        </span>
        <div className="flex flex-wrap gap-2">
          {Object.entries(REASON_CONFIG).map(([key, config]) => {
            const isSelected = selectedReasons.includes(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => onReasonToggle(key)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-primary-50 dark:bg-primary-950/20 border-primary-200 dark:border-primary-900/50 text-primary-700 dark:text-primary-400 scale-[1.02] shadow-sm'
                    : 'bg-transparent border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-450 hover:bg-gray-50 dark:hover:bg-gray-850'
                }`}
              >
                {config.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
