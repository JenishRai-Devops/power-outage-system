import { format, formatDistanceToNow, differenceInMinutes, parseISO } from 'date-fns';

/**
 * Formats a date string into a relative time (e.g. "2 hours ago")
 */
export const formatRelativeTime = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    return formatDistanceToNow(date, { addSuffix: true });
  } catch (e) {
    return 'N/A';
  }
};

/**
 * Formats a date string into a full readable date-time (e.g. "16 Jul 2026, 05:30 PM")
 */
export const formatFullDateTime = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    return format(date, 'dd MMM yyyy, hh:mm a');
  } catch (e) {
    return 'N/A';
  }
};

/**
 * Formats a date string into time only (e.g. "05:30 PM")
 */
export const formatTimeOnly = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    return format(date, 'hh:mm a');
  } catch (e) {
    return 'N/A';
  }
};

/**
 * Computes duration between two date strings (e.g. "3 hr 15 mins")
 */
export const getDurationString = (startString, endString) => {
  if (!startString || !endString) return 'N/A';
  try {
    const start = typeof startString === 'string' ? parseISO(startString) : new Date(startString);
    const end = typeof endString === 'string' ? parseISO(endString) : new Date(endString);
    const totalMinutes = differenceInMinutes(end, start);
    if (totalMinutes < 0) return 'N/A';
    
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    
    if (hours === 0) {
      return `${minutes} mins`;
    }
    return `${hours} hr ${minutes} mins`;
  } catch (e) {
    return 'N/A';
  }
};
