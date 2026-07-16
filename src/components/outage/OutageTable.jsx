import React, { useState } from 'react';
import { 
  IoEyeOutline, 
  IoCreateOutline, 
  IoTrashOutline, 
  IoCheckmarkDoneOutline,
  IoChevronUpOutline,
  IoChevronDownOutline
} from 'react-icons/io5';
import StatusBadge from '../common/StatusBadge';
import { formatFullDateTime } from '../../utils/formatDate';

export default function OutageTable({ 
  outages = [], 
  onView, 
  onEdit, 
  onDelete, 
  onResolve 
}) {
  const [sortField, setSortField] = useState('reportedAt');
  const [sortDirection, setSortDirection] = useState('desc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Sort outages in memory
  const sortedOutages = [...outages].sort((a, b) => {
    let aVal, bVal;
    
    if (sortField === 'location') {
      aVal = a.location.village.toLowerCase();
      bVal = b.location.village.toLowerCase();
    } else if (sortField === 'reason') {
      aVal = a.reason.toLowerCase();
      bVal = b.reason.toLowerCase();
    } else {
      aVal = a[sortField] || '';
      bVal = b[sortField] || '';
    }

    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const renderSortIcon = (field) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' 
      ? <IoChevronUpOutline className="w-3.5 h-3.5" /> 
      : <IoChevronDownOutline className="w-3.5 h-3.5" />;
  };

  return (
    <div className="w-full">
      {/* Horizontally scrollable table container on desktop */}
      <div className="hidden md:block overflow-x-auto bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl shadow-sm transition-colors">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase bg-gray-50/50 dark:bg-gray-850/50">
              <th className="px-6 py-4 cursor-pointer hover:text-primary-650" onClick={() => handleSort('id')}>
                <div className="flex items-center gap-1">ID {renderSortIcon('id')}</div>
              </th>
              <th className="px-6 py-4 cursor-pointer hover:text-primary-650" onClick={() => handleSort('location')}>
                <div className="flex items-center gap-1">Location {renderSortIcon('location')}</div>
              </th>
              <th className="px-6 py-4 cursor-pointer hover:text-primary-650" onClick={() => handleSort('reason')}>
                <div className="flex items-center gap-1">Reason {renderSortIcon('reason')}</div>
              </th>
              <th className="px-6 py-4 cursor-pointer hover:text-primary-650" onClick={() => handleSort('status')}>
                <div className="flex items-center gap-1">Status {renderSortIcon('status')}</div>
              </th>
              <th className="px-6 py-4 cursor-pointer hover:text-primary-650" onClick={() => handleSort('estimatedRestoration')}>
                <div className="flex items-center gap-1">Restoration {renderSortIcon('estimatedRestoration')}</div>
              </th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-850 text-sm text-gray-700 dark:text-gray-300">
            {sortedOutages.map((o) => (
              <tr 
                key={o.id}
                className="hover:bg-gray-50/55 dark:hover:bg-gray-850/40 transition-colors"
              >
                <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">
                  {o.id}
                </td>
                <td className="px-6 py-4 max-w-[200px] truncate" title={`${o.location.line1}, ${o.location.village}`}>
                  {o.location.village}, {o.location.city}
                </td>
                <td className="px-6 py-4 font-semibold text-gray-800 dark:text-gray-200 max-w-[220px] truncate" title={o.reason}>
                  {o.reason}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={o.status} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-xs">
                  {formatFullDateTime(o.estimatedRestoration)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onView(o)}
                      className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200 transition-colors cursor-pointer"
                      title="View Details"
                    >
                      <IoEyeOutline className="w-4.5 h-4.5" />
                    </button>
                    <button
                      onClick={() => onEdit(o)}
                      className="p-1.5 rounded-lg text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-950/20 hover:text-primary-750 transition-colors cursor-pointer"
                      title="Edit Report"
                    >
                      <IoCreateOutline className="w-4.5 h-4.5" />
                    </button>
                    {o.status !== 'resolved' && (
                      <button
                        onClick={() => onResolve(o)}
                        className="p-1.5 rounded-lg text-green-650 hover:bg-green-50 dark:hover:bg-green-950/20 hover:text-green-750 transition-colors cursor-pointer"
                        title="Mark Resolved"
                      >
                        <IoCheckmarkDoneOutline className="w-4.5 h-4.5" />
                      </button>
                    )}
                    <button
                      onClick={() => onDelete(o)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 hover:text-red-750 transition-colors cursor-pointer"
                      title="Delete Report"
                    >
                      <IoTrashOutline className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Stacked cards on mobile devices */}
      <div className="block md:hidden space-y-4">
        {sortedOutages.map((o) => (
          <div 
            key={o.id}
            className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-4 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-gray-900 dark:text-white">{o.id}</span>
              <StatusBadge status={o.status} />
            </div>
            
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-gray-800 dark:text-gray-100">{o.reason}</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {o.location.village}, {o.location.city} ({o.location.pincode})
              </p>
            </div>

            <div className="flex justify-between items-center text-[11px] text-gray-400 dark:text-gray-500 border-t border-gray-100 dark:border-gray-800/80 pt-2.5">
              <span>Restoration:</span>
              <span className="font-bold text-gray-700 dark:text-gray-300">
                {formatFullDateTime(o.estimatedRestoration)}
              </span>
            </div>

            {/* Mobile Actions */}
            <div className="flex justify-end gap-2.5 pt-1.5">
              <button
                onClick={() => onView(o)}
                className="px-2.5 py-1.5 rounded-xl border border-gray-205 dark:border-gray-800 text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1"
              >
                <IoEyeOutline className="w-3.5 h-3.5" /> View
              </button>
              <button
                onClick={() => onEdit(o)}
                className="px-2.5 py-1.5 rounded-xl border border-primary-200 dark:border-primary-900/50 text-xs font-semibold text-primary-600 dark:text-primary-400 flex items-center gap-1"
              >
                <IoCreateOutline className="w-3.5 h-3.5" /> Edit
              </button>
              {o.status !== 'resolved' && (
                <button
                  onClick={() => onResolve(o)}
                  className="px-2.5 py-1.5 rounded-xl border border-green-200 dark:border-green-900/50 text-xs font-semibold text-green-650 dark:text-green-400 flex items-center gap-1"
                >
                  <IoCheckmarkDoneOutline className="w-3.5 h-3.5" /> Resolve
                </button>
              )}
              <button
                onClick={() => onDelete(o)}
                className="px-2.5 py-1.5 rounded-xl border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-650 dark:text-red-400 flex items-center gap-1"
              >
                <IoTrashOutline className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
