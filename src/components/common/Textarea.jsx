import React, { useId } from 'react';

export default function Textarea({
  label,
  error,
  rows = 3,
  className = '',
  ...props
}) {
  const id = useId();

  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-semibold text-gray-700 dark:text-gray-300"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all ${
          error
            ? 'border-red-500 dark:border-red-800 focus:border-red-500 focus:ring-red-500/20'
            : ''
        }`}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <span
          id={`${id}-error`}
          className="text-xs text-red-600 dark:text-red-400 font-medium"
        >
          {error}
        </span>
      )}
    </div>
  );
}
