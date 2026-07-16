import React from 'react';
import { BiLoaderAlt } from 'react-icons/bi';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  onClick,
  disabled = false,
  loading = false,
  className = '',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) {
  const baseStyle = "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";
  
  const variants = {
    primary: "bg-primary-600 hover:bg-primary-700 text-white shadow-sm hover:shadow focus:ring-primary-500 border border-transparent",
    secondary: "bg-secondary-500 hover:bg-secondary-600 text-white shadow-sm hover:shadow focus:ring-secondary-400 border border-transparent",
    danger: "bg-red-600 hover:bg-red-700 text-white shadow-sm hover:shadow focus:ring-red-500 border border-transparent",
    outline: "border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 focus:ring-primary-500",
    light: "bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 focus:ring-gray-400",
    ghost: "bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 focus:ring-gray-400"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
    lg: "px-6 py-3 text-base gap-2.5",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading ? (
        <BiLoaderAlt className="w-5 h-5 animate-spin" />
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="w-4.5 h-4.5 shrink-0" />}
          {children}
          {Icon && iconPosition === 'right' && <Icon className="w-4.5 h-4.5 shrink-0" />}
        </>
      )}
    </button>
  );
}
