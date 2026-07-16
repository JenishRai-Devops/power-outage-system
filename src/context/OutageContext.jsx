import React, { createContext, useContext, useState, useEffect } from 'react';
import initialOutages from '../data/mockOutages.json';

const OutageContext = createContext();

export const OutageProvider = ({ children }) => {
  const [outages, setOutages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [shouldFail, setShouldFail] = useState(false); // Developer toggle to simulate API failures

  const fetchOutages = async () => {
    setLoading(true);
    setError(null);
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (shouldFail) {
      setError("Failed to fetch outages from the power grid telemetry service. Connection timed out.");
      setLoading(false);
      return;
    }

    // Load from local JSON if we haven't loaded yet
    if (outages.length === 0) {
      setOutages(initialOutages);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchOutages();
  }, [shouldFail]);

  const addOutage = (outageData) => {
    // Generate a unique ID like OUT-2026-0015
    const nextIdNumber = outages.length > 0 
      ? Math.max(...outages.map(o => parseInt(o.id.split('-')[2]) || 0)) + 1 
      : 15;
    const newId = `OUT-2026-${String(nextIdNumber).padStart(4, '0')}`;
    
    const now = new Date().toISOString();
    const newOutage = {
      id: newId,
      location: {
        line1: outageData.line1,
        village: outageData.village,
        city: outageData.city,
        state: outageData.state,
        pincode: outageData.pincode,
      },
      reason: outageData.reason,
      reasonCode: outageData.reasonCode,
      status: outageData.status,
      affectedHouseholds: parseInt(outageData.affectedHouseholds || 0),
      reportedAt: now,
      lastUpdated: now,
      estimatedRestoration: outageData.estimatedRestoration,
      technician: outageData.technician || null,
      notes: outageData.notes || "",
    };

    setOutages((prev) => [newOutage, ...prev]);
    return newOutage;
  };

  const updateOutage = (id, updatedFields) => {
    const now = new Date().toISOString();
    setOutages((prev) =>
      prev.map((o) => {
        if (o.id === id) {
          const newStatus = updatedFields.status || o.status;
          return {
            ...o,
            ...updatedFields,
            location: updatedFields.location ? { ...o.location, ...updatedFields.location } : o.location,
            lastUpdated: now,
            estimatedRestoration: newStatus === 'resolved' ? now : (updatedFields.estimatedRestoration || o.estimatedRestoration),
          };
        }
        return o;
      })
    );
  };

  const deleteOutage = (id) => {
    setOutages((prev) => prev.filter((o) => o.id !== id));
  };

  const resolveOutage = (id, notes = "Power fully restored by repair crew.") => {
    const now = new Date().toISOString();
    setOutages((prev) =>
      prev.map((o) => {
        if (o.id === id) {
          return {
            ...o,
            status: 'resolved',
            lastUpdated: now,
            estimatedRestoration: now,
            notes: notes,
          };
        }
        return o;
      })
    );
  };

  return (
    <OutageContext.Provider
      value={{
        outages,
        loading,
        error,
        shouldFail,
        setShouldFail,
        retryFetch: fetchOutages,
        addOutage,
        updateOutage,
        deleteOutage,
        resolveOutage,
      }}
    >
      {children}
    </OutageContext.Provider>
  );
};

export const useOutages = () => {
  const context = useContext(OutageContext);
  if (!context) {
    throw new Error('useOutages must be used within an OutageProvider');
  }
  return context;
};
