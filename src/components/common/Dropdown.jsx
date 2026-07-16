import React, { useId } from 'react';

export default function Dropdown({
  label,
  options = [],
  error,
  placeholder = 'Select an option',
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
      <div className="relative rounded-xl shadow-sm">
        <select
          id={id}
          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none cursor-pointer ${
            error
              ? 'border-red-500 dark:border-red-800 focus:border-red-500 focus:ring-red-500/20'
              : ''
          }`}
          defaultValue=""
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {/* Custom Chevron Icon */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 dark:text-gray-500">
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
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
