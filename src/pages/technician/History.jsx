import React from 'react';
import { useOutages } from '../../context/OutageContext';
import { formatFullDateTime, getDurationString } from '../../utils/formatDate';
import { IoCheckmarkCircleOutline, IoTimeOutline, IoLocationOutline } from 'react-icons/io5';

export default function History() {
  const { outages, loading } = useOutages();

  const resolvedOutages = outages.filter((o) => o.status === 'resolved');

  return (
    <div className="space-y-6 text-left w-full">
      <div>
        <h2 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">
          Resolved Outage Archive
        </h2>
        <p className="text-xs text-gray-550 dark:text-gray-400">
          Read-only history logs of fully restored sectors and repair durations.
        </p>
      </div>

      {loading ? (
        <div className="p-8 text-center bg-white dark:bg-gray-900 border border-gray-150 rounded-2xl animate-pulse">
          <p className="text-xs text-gray-400">Accessing history logs...</p>
        </div>
      ) : resolvedOutages.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-10 text-center flex flex-col items-center gap-3">
          <IoCheckmarkCircleOutline className="w-8 h-8 text-green-500" />
          <h4 className="text-sm font-bold text-gray-800 dark:text-white font-bold">No History Logs</h4>
          <p className="text-xs text-gray-500 max-w-xs mx-auto">
            No resolved grid tickets found in the current archive registry.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl shadow-sm transition-colors">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase bg-gray-50/50 dark:bg-gray-850/50">
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Outage Cause</th>
                <th className="px-6 py-4">Resolved Timestamp</th>
                <th className="px-6 py-4 text-right">Repair Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-850 text-sm text-gray-700 dark:text-gray-300">
              {resolvedOutages.map((o) => (
                <tr 
                  key={o.id}
                  className="hover:bg-gray-55 dark:hover:bg-gray-850/40 transition-colors"
                >
                  <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">
                    {o.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-850 dark:text-gray-200">
                        {o.location.village}, {o.location.city}
                      </span>
                      <span className="text-[10px] text-gray-400 leading-normal flex items-center gap-1 mt-0.5">
                        <IoLocationOutline className="w-3.5 h-3.5" /> {o.location.line1}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-800 dark:text-gray-200 max-w-[240px] truncate" title={o.reason}>
                    {o.reason}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs">
                    {formatFullDateTime(o.lastUpdated)}
                  </td>
                  <td className="px-6 py-4 text-right font-black text-xs text-green-650 dark:text-green-400 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 justify-end">
                      <IoTimeOutline className="w-4 h-4 shrink-0" />
                      {getDurationString(o.reportedAt, o.lastUpdated)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
