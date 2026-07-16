import React from 'react';

export default function StatCard({
  title,
  value,
  icon: Icon,
  iconBg = 'bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400',
  description,
  className = ''
}) {
  return (
    <div className={`bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-6 shadow-sm flex items-center justify-between transition-all duration-250 hover:shadow-md hover:border-primary-500/10 ${className}`}>
      <div className="space-y-1">
        <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
          {title}
        </span>
        <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
          {value}
        </h3>
        {description && (
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold leading-none pt-0.5">
            {description}
          </p>
        )}
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
        <Icon className="w-5.5 h-5.5" />
      </div>
    </div>
  );
}
