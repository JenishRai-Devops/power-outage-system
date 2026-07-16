import React from 'react';

export function Spinner({ className = 'w-8 h-8 text-primary-600' }) {
  return (
    <svg
      className={`animate-spin ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-label="Loading"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

export function CardSkeleton({ count = 3 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800/60 rounded-2xl p-5 shadow-sm space-y-4 animate-pulse"
        >
          <div className="flex items-center justify-between">
            <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-24" />
            <div className="h-6 bg-gray-200 dark:bg-gray-850 rounded-full w-28" />
          </div>
          <div className="space-y-2">
            <div className="h-5 bg-gray-200 dark:bg-gray-850 rounded w-3/4" />
            <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-5/6" />
          </div>
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-20" />
            <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-16" />
          </div>
        </div>
      ))}
    </>
  );
}

export function TableRowSkeleton({ cols = 5, rows = 5 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rIdx) => (
        <tr key={rIdx} className="border-b border-gray-100 dark:border-gray-800 animate-pulse">
          {Array.from({ length: cols }).map((_, cIdx) => (
            <td key={cIdx} className="px-6 py-4">
              <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-2/3" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

export function StatSkeleton({ count = 4 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800/60 shadow-sm flex items-center justify-between animate-pulse"
        >
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 dark:bg-gray-850 rounded w-16" />
            <div className="h-7 bg-gray-200 dark:bg-gray-850 rounded w-12" />
          </div>
          <div className="w-12 h-12 bg-gray-200 dark:bg-gray-850 rounded-xl" />
        </div>
      ))}
    </>
  );
}

export default function Loader({ fullPage = false, className = '' }) {
  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#F5F6FA] dark:bg-gray-950 transition-colors duration-200">
        <div className="flex flex-col items-center gap-3">
          <Spinner className="w-10 h-10 text-primary-600 animate-spin" />
          <span className="text-sm font-bold text-gray-500 dark:text-gray-400">
            PowerWatch is connecting...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center p-6 ${className}`}>
      <Spinner />
    </div>
  );
}
