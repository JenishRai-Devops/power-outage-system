import React, { useState } from 'react';
import { IoAddCircleOutline, IoTrashOutline } from 'react-icons/io5';
import Input from '../../components/common/Input';
import Textarea from '../../components/common/Textarea';
import Dropdown from '../../components/common/Dropdown';
import Button from '../../components/common/Button';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { useOutages } from '../../context/OutageContext';
import { useToast } from '../../context/ToastContext';
import { REASON_CONFIG } from '../../utils/statusConfig';

export default function ReportOutage() {
  const { addOutage } = useOutages();
  const { showToast } = useToast();

  const initialForm = {
    line1: '',
    village: '',
    city: '',
    state: 'Gujarat',
    pincode: '',
    reasonCode: '',
    status: 'active',
    estimatedRestoration: '',
    notes: '',
  };

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const isDirty =
    form.line1 ||
    form.village ||
    form.city ||
    form.pincode ||
    form.reasonCode ||
    form.notes ||
    form.estimatedRestoration;

  const handleChange = (field, val) => {
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.line1.trim()) errs.line1 = 'Exact line address is required';
    if (!form.village.trim()) errs.village = 'Village/Sector is required';
    if (!form.city.trim()) errs.city = 'City/District is required';
    if (!form.pincode.trim()) {
      errs.pincode = 'Pincode is required';
    } else if (!/^[0-9]{6}$/.test(form.pincode.trim())) {
      errs.pincode = 'Must be a 6-digit number';
    }
    if (!form.reasonCode) errs.reasonCode = 'Reason is required';
    if (!form.status) errs.status = 'Status is required';
    if (!form.estimatedRestoration) errs.estimatedRestoration = 'Restoration time is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Validation failed. Please fill in all required fields.', 'error');
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      // Find the text label for the reason code
      const reasonLabel = REASON_CONFIG[form.reasonCode]?.fullText || 'Technical Issue';

      addOutage({
        ...form,
        reason: reasonLabel,
        // Set the technician profile to the logged in dispatcher or a default
        technician: { id: 'TECH-101', name: 'A. Sharma' },
        estimatedRestoration: new Date(form.estimatedRestoration).toISOString()
      });

      showToast(`Outage report submitted successfully!`, 'success');
      setForm(initialForm);
      setErrors({});
    } catch (err) {
      showToast('Failed to log outage report.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleClearForm = () => {
    if (isDirty) {
      setConfirmClearOpen(true);
    } else {
      setForm(initialForm);
      setErrors({});
    }
  };

  const confirmClear = () => {
    setForm(initialForm);
    setErrors({});
    setConfirmClearOpen(false);
    showToast('Form cleared', 'info');
  };

  const reasonOptions = Object.entries(REASON_CONFIG).map(([key, cfg]) => ({
    value: key,
    label: cfg.label,
  }));

  const statusOptions = [
    { value: 'active', label: 'Active Outage' },
    { value: 'in_progress', label: 'Repair In Progress' },
    { value: 'resolved', label: 'Restored/Resolved' },
    { value: 'maintenance', label: 'Scheduled Maintenance' },
  ];

  return (
    <div className="space-y-6 text-left max-w-3xl mx-auto">
      <div>
        <h2 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">
          Log New Grid Outage
        </h2>
        <p className="text-xs text-gray-550 dark:text-gray-400">
          File a grid report to update public pages and dispatch telemetry.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm transition-colors"
      >
        {/* Row 1: Line Address */}
        <Textarea
          label="Exact Location Line Address"
          value={form.line1}
          onChange={(e) => handleChange('line1', e.target.value)}
          error={errors.line1}
          placeholder="e.g. Opposite pole #21, Station Road near bus depot"
          rows={2}
          disabled={loading}
        />

        {/* Row 2: Village, City, Pin */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="Village / Ward / Sector"
            value={form.village}
            onChange={(e) => handleChange('village', e.target.value)}
            error={errors.village}
            placeholder="e.g. Bardoli"
            disabled={loading}
          />
          <Input
            label="City / Town"
            value={form.city}
            onChange={(e) => handleChange('city', e.target.value)}
            error={errors.city}
            placeholder="e.g. Surat"
            disabled={loading}
          />
          <Input
            label="Pincode"
            value={form.pincode}
            onChange={(e) => handleChange('pincode', e.target.value)}
            error={errors.pincode}
            placeholder="e.g. 394601"
            disabled={loading}
          />
        </div>

        {/* Row 3: Reason Code & Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Dropdown
            label="Root Cause"
            value={form.reasonCode}
            onChange={(e) => handleChange('reasonCode', e.target.value)}
            error={errors.reasonCode}
            options={reasonOptions}
            placeholder="Select outage reason"
            disabled={loading}
          />
          <Dropdown
            label="Initial Status"
            value={form.status}
            onChange={(e) => handleChange('status', e.target.value)}
            error={errors.status}
            options={statusOptions}
            placeholder="Select grid status"
            disabled={loading}
          />
        </div>

        {/* Row 4: Restoration Time & Households */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Expected Restoration Time"
            type="datetime-local"
            value={form.estimatedRestoration}
            onChange={(e) => handleChange('estimatedRestoration', e.target.value)}
            error={errors.estimatedRestoration}
            disabled={loading}
          />
          <Input
            label="Affected Households count"
            type="number"
            value={form.affectedHouseholds}
            onChange={(e) => handleChange('affectedHouseholds', e.target.value)}
            placeholder="e.g. 240"
            disabled={loading}
          />
        </div>

        {/* Row 5: Notes */}
        <Textarea
          label="Dispatcher Notes / Actions"
          value={form.notes}
          onChange={(e) => handleChange('notes', e.target.value)}
          placeholder="e.g. Team dispatched with utility vehicle, tree cutting underway..."
          rows={3}
          disabled={loading}
        />

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
          <Button
            variant="outline"
            onClick={handleClearForm}
            disabled={loading}
            icon={IoTrashOutline}
            size="sm"
          >
            Clear Form
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            icon={IoAddCircleOutline}
            size="sm"
          >
            Submit Incident Report
          </Button>
        </div>
      </form>

      {/* Clear Confirmation Dialog */}
      <ConfirmDialog
        isOpen={confirmClearOpen}
        onClose={() => setConfirmClearOpen(false)}
        onConfirm={confirmClear}
        title="Discard Form Data"
        message="You have unsaved changes in this form. Are you sure you want to clear all fields?"
        confirmText="Clear Form"
        cancelText="Keep Editing"
        variant="danger"
      />
    </div>
  );
}
