import React from 'react';
import { IoSearchOutline, IoCloseCircle } from 'react-icons/io5';

export default function SearchBar({ value, onChange, placeholder = "Search by village, city, pin, or address..." }) {
  return (
    <div className="relative w-full rounded-2xl shadow-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 dark:text-gray-500">
        <IoSearchOutline className="w-5 h-5" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800/80 pl-11 pr-10 py-3 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-650 dark:hover:text-gray-300 transition-colors"
          aria-label="Clear search"
        >
          <IoCloseCircle className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
