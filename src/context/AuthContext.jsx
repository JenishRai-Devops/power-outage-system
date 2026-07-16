import React, { createContext, useContext, useState } from 'react';
import mockTechnicians from '../data/mockTechnicians.json';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (employeeId, password) => {
    setLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    if (!employeeId || !password) {
      setLoading(false);
      throw new Error('Please fill in all fields');
    }

    // Lookup technician
    const matched = mockTechnicians.find(
      (tech) => tech.id.toLowerCase() === employeeId.trim().toLowerCase()
    );

    if (matched) {
      setUser(matched);
    } else {
      // Allow any non-empty credentials, create dummy tech if not matched
      setUser({
        id: employeeId.toUpperCase(),
        name: `Tech. ${employeeId}`,
        email: `${employeeId.toLowerCase()}@powerwatch.gov.in`,
        phone: "+91 99999 88888",
        department: "General Grid Operations",
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${employeeId}`
      });
    }

    setLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updatedData) => {
    setUser((prev) => (prev ? { ...prev, ...updatedData } : null));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
