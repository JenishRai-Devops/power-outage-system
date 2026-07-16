import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { IoPersonOutline, IoSaveOutline } from 'react-icons/io5';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    department: user?.department || '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setErrors({ name: 'Name is required' });
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    
    updateProfile(form);
    showToast('Crew profile updated successfully', 'success');
    setLoading(false);
  };

  return (
    <div className="space-y-6 text-left max-w-2xl mx-auto">
      <div>
        <h2 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">
          Technician Profile
        </h2>
        <p className="text-xs text-gray-550 dark:text-gray-400">
          Manage your personal details, email nodes, and control assignments.
        </p>
      </div>

      {user && (
        <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-6 shadow-sm space-y-6 transition-colors">
          {/* Header row with Avatar */}
          <div className="flex flex-col sm:flex-row items-center gap-5 border-b border-gray-100 dark:border-gray-800 pb-5">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-20 h-20 rounded-full border-3 border-primary-500 shadow-md shrink-0 bg-gray-50"
            />
            <div className="text-center sm:text-left space-y-1">
              <h3 className="text-base font-extrabold text-gray-900 dark:text-white">
                {user.name}
              </h3>
              <span className="inline-block text-xs font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/30 border border-primary-200 dark:border-primary-900/50 px-2.5 py-0.5 rounded-full">
                ID Reference: {user.id}
              </span>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider pt-1">
                {user.department}
              </p>
            </div>
          </div>

          {/* Edit Form */}
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Crew Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                error={errors.name}
                disabled={loading}
              />
              <Input
                label="Department Division"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                disabled={true} // Read-only department mapping
                className="opacity-80"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Registered Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                disabled={loading}
                type="email"
              />
              <Input
                label="Contact Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                disabled={loading}
              />
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-800 text-right">
              <Button
                type="submit"
                variant="primary"
                loading={loading}
                icon={IoSaveOutline}
                size="sm"
              >
                Save Profile Changes
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
