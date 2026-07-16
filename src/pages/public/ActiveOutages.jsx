import React, { useState } from 'react';
import { useOutages } from '../../context/OutageContext';
import useDebounce from '../../hooks/useDebounce';
import SearchBar from '../../components/outage/SearchBar';
import FilterPanel from '../../components/outage/FilterPanel';
import OutageCard from '../../components/outage/OutageCard';
import { CardSkeleton } from '../../components/common/Loader';
import { IoFlashOffOutline, IoAlertCircleOutline } from 'react-icons/io5';

export default function ActiveOutages() {
  const { outages, loading, error, retryFetch } = useOutages();
  
  // State for search and filter options
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [selectedReasons, setSelectedReasons] = useState([]);

  const debouncedSearch = useDebounce(searchTerm, 400);

  if (error) {
    return (
      <div className="max-w-md mx-auto my-16 text-center p-8 bg-white dark:bg-gray-900 border border-red-200 dark:border-red-950 rounded-2xl space-y-4 shadow-lg transition-colors">
        <IoAlertCircleOutline className="w-12 h-12 text-red-650 mx-auto" />
        <h3 className="text-base font-bold text-gray-900 dark:text-white">Telemetry Service Offline</h3>
        <p className="text-xs text-gray-550 dark:text-gray-400 leading-relaxed">{error}</p>
        <button
          type="button"
          onClick={retryFetch}
          className="px-4.5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all shadow cursor-pointer"
        >
          Reconnect Telemetry
        </button>
      </div>
    );
  }


  // Toggle helpers
  const handleStatusToggle = (status) => {
    setSelectedStatuses((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
  };

  const handleReasonToggle = (reasonCode) => {
    setSelectedReasons((prev) =>
      prev.includes(reasonCode) ? prev.filter((r) => r !== reasonCode) : [...prev, reasonCode]
    );
  };

  const handleClearAll = () => {
    setSearchTerm('');
    setSelectedStatuses([]);
    setSelectedReasons([]);
  };

  // Perform filtration
  const filteredOutages = outages.filter((o) => {
    const searchVal = debouncedSearch.toLowerCase().trim();
    const matchesSearch = 
      !searchVal ||
      o.location.village.toLowerCase().includes(searchVal) ||
      o.location.city.toLowerCase().includes(searchVal) ||
      o.location.line1.toLowerCase().includes(searchVal) ||
      o.location.pincode.includes(searchVal) ||
      o.id.toLowerCase().includes(searchVal) ||
      o.reason.toLowerCase().includes(searchVal);

    const matchesStatus =
      selectedStatuses.length === 0 || selectedStatuses.includes(o.status);

    const matchesReason =
      selectedReasons.length === 0 || selectedReasons.includes(o.reasonCode);

    return matchesSearch && matchesStatus && matchesReason;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
          Active Outages & Grid Incidents
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Real-time updates of ongoing repairs, planned upgrades, and new reports.
        </p>
      </div>

      {/* Control Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column - Filter Panel */}
        <div className="lg:col-span-4 space-y-6">
          <FilterPanel
            selectedStatuses={selectedStatuses}
            onStatusToggle={handleStatusToggle}
            selectedReasons={selectedReasons}
            onReasonToggle={handleReasonToggle}
            onClearAll={handleClearAll}
          />
        </div>

        {/* Right column - Search bar and Card Grid */}
        <div className="lg:col-span-8 space-y-6">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />

          {/* Cards Grid / Loader */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <CardSkeleton count={4} />
            </div>
          ) : filteredOutages.length === 0 ? (
            /* Illustrated Empty State */
            <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-4 transition-colors">
              <div className="p-4 rounded-full bg-gray-50 dark:bg-gray-850 text-gray-400 dark:text-gray-505">
                <IoFlashOffOutline className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-gray-900 dark:text-white">
                  No Matching Grid Incidents
                </h3>
                <p className="text-xs text-gray-505 dark:text-gray-400 max-w-sm mx-auto">
                  We couldn't find any outages matching your criteria. Try adjusting your search term or clearing active filters.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClearAll}
                className="px-4.5 py-2 rounded-xl text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white shadow-sm transition-all"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredOutages.map((o) => (
                <OutageCard key={o.id} outage={o} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
