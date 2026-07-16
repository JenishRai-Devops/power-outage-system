import React, { useState } from 'react';
import { useOutages } from '../../context/OutageContext';
import { useToast } from '../../context/ToastContext';
import OutageTable from '../../components/outage/OutageTable';
import SearchBar from '../../components/outage/SearchBar';
import Dropdown from '../../components/common/Dropdown';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Textarea from '../../components/common/Textarea';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import StatusBadge from '../../components/common/StatusBadge';
import { formatFullDateTime, formatRelativeTime } from '../../utils/formatDate';
import { REASON_CONFIG } from '../../utils/statusConfig';
import { IoBuildOutline, IoAlertCircleOutline, IoListOutline } from 'react-icons/io5';

export default function ManageOutages() {
  const { outages, loading, error, updateOutage, deleteOutage, resolveOutage, retryFetch } = useOutages();
  const { showToast } = useToast();

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Modals state
  const [viewingOutage, setViewingOutage] = useState(null);
  const [editingOutage, setEditingOutage] = useState(null);
  const [deletingOutage, setDeletingOutage] = useState(null);
  const [resolvingOutage, setResolvingOutage] = useState(null);

  // Edit Form State
  const [editForm, setEditForm] = useState(null);
  const [editErrors, setEditErrors] = useState({});
  const [editLoading, setEditLoading] = useState(false);

  // Action Triggers
  const handleView = (outage) => setViewingOutage(outage);
  
  const handleEditInit = (outage) => {
    setEditingOutage(outage);
    // Convert date string for datetime-local picker input format (YYYY-MM-DDThh:mm)
    let formattedDate = '';
    if (outage.estimatedRestoration) {
      try {
        const dateObj = new Date(outage.estimatedRestoration);
        // Correct timezone offset representation
        const offset = dateObj.getTimezoneOffset();
        const localDate = new Date(dateObj.getTime() - (offset * 60 * 1000));
        formattedDate = localDate.toISOString().slice(0, 16);
      } catch (e) {
        formattedDate = '';
      }
    }

    setEditForm({
      line1: outage.location.line1,
      village: outage.location.village,
      city: outage.location.city,
      pincode: outage.location.pincode,
      reasonCode: outage.reasonCode,
      status: outage.status,
      estimatedRestoration: formattedDate,
      notes: outage.notes || '',
    });
    setEditErrors({});
  };

  const handleEditChange = (field, val) => {
    setEditForm((prev) => ({ ...prev, [field]: val }));
    if (editErrors[field]) {
      setEditErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validateEdit = () => {
    const errs = {};
    if (!editForm.line1.trim()) errs.line1 = 'Address is required';
    if (!editForm.village.trim()) errs.village = 'Village is required';
    if (!editForm.city.trim()) errs.city = 'City is required';
    if (!editForm.pincode.trim()) {
      errs.pincode = 'Pincode is required';
    } else if (!/^[0-9]{6}$/.test(editForm.pincode.trim())) {
      errs.pincode = 'Must be a 6-digit number';
    }
    if (!editForm.reasonCode) errs.reasonCode = 'Reason is required';
    if (!editForm.status) errs.status = 'Status is required';
    if (!editForm.estimatedRestoration) errs.estimatedRestoration = 'Restoration time is required';
    return errs;
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateEdit();
    if (Object.keys(validationErrors).length > 0) {
      setEditErrors(validationErrors);
      showToast('Validation errors found', 'error');
      return;
    }

    setEditLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      const reasonLabel = REASON_CONFIG[editForm.reasonCode]?.fullText || 'Technical Issue';
      
      updateOutage(editingOutage.id, {
        location: {
          line1: editForm.line1,
          village: editForm.village,
          city: editForm.city,
          state: editingOutage.location.state,
          pincode: editForm.pincode,
        },
        reasonCode: editForm.reasonCode,
        reason: reasonLabel,
        status: editForm.status,
        estimatedRestoration: new Date(editForm.estimatedRestoration).toISOString(),
        notes: editForm.notes,
      });

      showToast(`Outage report ${editingOutage.id} updated successfully`, 'success');
      setEditingOutage(null);
      setEditForm(null);
    } catch (err) {
      showToast('Failed to update report', 'error');
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    setEditLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    deleteOutage(deletingOutage.id);
    showToast(`Outage report ${deletingOutage.id} deleted`, 'success');
    setDeletingOutage(null);
    setEditLoading(false);
  };

  const handleResolveConfirm = async () => {
    setEditLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    resolveOutage(resolvingOutage.id, "Marked resolved via dispatcher console.");
    showToast(`Outage report ${resolvingOutage.id} marked as resolved`, 'success');
    setResolvingOutage(null);
    setEditLoading(false);
  };

  // Telemetry filtration
  const filteredOutages = outages.filter((o) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.location.village.toLowerCase().includes(q) ||
      o.location.city.toLowerCase().includes(q) ||
      o.location.pincode.includes(q) ||
      o.reason.toLowerCase().includes(q);

    const matchesStatus = !statusFilter || o.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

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

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-red-200 dark:border-red-950 p-8 rounded-2xl shadow text-center max-w-lg mx-auto space-y-4 my-10">
        <IoAlertCircleOutline className="w-12 h-12 text-red-650 mx-auto" />
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Telemetry Sync Failed</h3>
        <p className="text-xs text-gray-550 dark:text-gray-400 leading-relaxed">{error}</p>
        <Button variant="danger" onClick={retryFetch} size="sm">
          Retry Grid Sync
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-left w-full">
      <div>
        <h2 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">
          Manage Power Incidents
        </h2>
        <p className="text-xs text-gray-550 dark:text-gray-400">
          Search, update, assign crews, or resolve grid outages in real-time.
        </p>
      </div>

      {/* Search and Table Filters */}
      <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-center transition-colors">
        <div className="flex-1 w-full">
          <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search ID, village, city or reason..." />
        </div>
        <div className="w-full sm:w-60">
          <Dropdown
            options={[
              { value: 'active', label: 'Active' },
              { value: 'in_progress', label: 'In Progress' },
              { value: 'resolved', label: 'Resolved' },
              { value: 'maintenance', label: 'Maintenance' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            placeholder="All Statuses"
            className="w-full"
          />
        </div>
      </div>

      {/* Outage Data Table */}
      {filteredOutages.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-10 text-center flex flex-col items-center gap-3 transition-colors">
          <IoListOutline className="w-8 h-8 text-gray-400" />
          <h4 className="text-sm font-bold text-gray-800 dark:text-white">No Reports Found</h4>
          <p className="text-xs text-gray-500 max-w-xs mx-auto">
            No incident logs match your query. Try clearing your search parameters.
          </p>
        </div>
      ) : (
        <OutageTable
          outages={filteredOutages}
          onView={handleView}
          onEdit={handleEditInit}
          onDelete={(o) => setDeletingOutage(o)}
          onResolve={(o) => setResolvingOutage(o)}
        />
      )}

      {/* VIEW MODAL */}
      {viewingOutage && (
        <Modal
          isOpen={!!viewingOutage}
          onClose={() => setViewingOutage(null)}
          title={`Outage Details: ${viewingOutage.id}`}
          size="md"
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-2.5">
              <span className="text-gray-450 font-bold uppercase tracking-wider">Current Grid Status:</span>
              <StatusBadge status={viewingOutage.status} />
            </div>

            <div className="space-y-2">
              <span className="text-gray-450 font-bold uppercase tracking-wider block">Location Nodes:</span>
              <p className="font-bold text-gray-850 dark:text-gray-250 leading-relaxed bg-gray-50 dark:bg-gray-850 p-3 rounded-xl border border-gray-100 dark:border-gray-800/40">
                {viewingOutage.location.line1}, {viewingOutage.location.village}, {viewingOutage.location.city}, {viewingOutage.location.state} - {viewingOutage.location.pincode}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-gray-450 font-bold uppercase tracking-wider block mb-1">Root Cause:</span>
                <span className="font-semibold text-gray-800 dark:text-gray-250">{viewingOutage.reason}</span>
              </div>
              <div>
                <span className="text-gray-450 font-bold uppercase tracking-wider block mb-1">Affected Households:</span>
                <span className="font-semibold text-gray-800 dark:text-gray-250">{viewingOutage.affectedHouseholds} homes</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-800 pt-3">
              <div>
                <span className="text-gray-450 font-bold uppercase tracking-wider block mb-1">Reported Time:</span>
                <span className="text-gray-800 dark:text-gray-250 font-semibold">{formatFullDateTime(viewingOutage.reportedAt)}</span>
              </div>
              <div>
                <span className="text-gray-450 font-bold uppercase tracking-wider block mb-1">Est. Restoration:</span>
                <span className="text-gray-800 dark:text-gray-250 font-semibold">{formatFullDateTime(viewingOutage.estimatedRestoration)}</span>
              </div>
            </div>

            {viewingOutage.technician && (
              <div className="border-t border-gray-100 dark:border-gray-800 pt-3">
                <span className="text-gray-450 font-bold uppercase tracking-wider block mb-1">Assigned Field Crew:</span>
                <span className="text-gray-800 dark:text-gray-205 font-bold">
                  {viewingOutage.technician.name} (Crew ID: {viewingOutage.technician.id})
                </span>
              </div>
            )}

            {viewingOutage.notes && (
              <div className="border-t border-gray-100 dark:border-gray-800 pt-3">
                <span className="text-gray-450 font-bold uppercase tracking-wider block mb-1">Operations Log Notes:</span>
                <p className="bg-yellow-50 dark:bg-yellow-950/10 border-l-3 border-secondary-400 p-2.5 rounded-r-xl italic leading-relaxed text-gray-700 dark:text-gray-300">
                  "{viewingOutage.notes}"
                </p>
              </div>
            )}

            <div className="text-right pt-4 border-t border-gray-100 dark:border-gray-800">
              <Button variant="light" onClick={() => setViewingOutage(null)} size="sm">
                Close
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* EDIT MODAL */}
      {editingOutage && editForm && (
        <Modal
          isOpen={!!editingOutage}
          onClose={() => setEditingOutage(null)}
          title={`Edit Outage Report: ${editingOutage.id}`}
          size="lg"
        >
          <form onSubmit={handleEditSubmit} className="space-y-4 text-left">
            <Textarea
              label="Line Address"
              value={editForm.line1}
              onChange={(e) => handleEditChange('line1', e.target.value)}
              error={editErrors.line1}
              disabled={editLoading}
              rows={2}
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Village / Sector"
                value={editForm.village}
                onChange={(e) => handleEditChange('village', e.target.value)}
                error={editErrors.village}
                disabled={editLoading}
              />
              <Input
                label="City"
                value={editForm.city}
                onChange={(e) => handleEditChange('city', e.target.value)}
                error={editErrors.city}
                disabled={editLoading}
              />
              <Input
                label="Pincode"
                value={editForm.pincode}
                onChange={(e) => handleEditChange('pincode', e.target.value)}
                error={editErrors.pincode}
                disabled={editLoading}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Dropdown
                label="Outage Cause"
                value={editForm.reasonCode}
                onChange={(e) => handleEditChange('reasonCode', e.target.value)}
                error={editErrors.reasonCode}
                options={reasonOptions}
                placeholder="Select reason"
                disabled={editLoading}
              />
              <Dropdown
                label="Outage Status"
                value={editForm.status}
                onChange={(e) => handleEditChange('status', e.target.value)}
                error={editErrors.status}
                options={statusOptions}
                placeholder="Select status"
                disabled={editLoading}
              />
            </div>

            <Input
              label="Expected Restoration Time"
              type="datetime-local"
              value={editForm.estimatedRestoration}
              onChange={(e) => handleEditChange('estimatedRestoration', e.target.value)}
              error={editErrors.estimatedRestoration}
              disabled={editLoading}
            />

            <Textarea
              label="Additional Notes / Actions Log"
              value={editForm.notes}
              onChange={(e) => handleEditChange('notes', e.target.value)}
              placeholder="Provide crew dispatch info, parts details..."
              disabled={editLoading}
              rows={2}
            />

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
              <Button
                variant="outline"
                onClick={() => setEditingOutage(null)}
                disabled={editLoading}
                size="sm"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                loading={editLoading}
                size="sm"
              >
                Save Changes
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* DELETE CONFIRMATION DIALOG */}
      <ConfirmDialog
        isOpen={!!deletingOutage}
        onClose={() => setDeletingOutage(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Outage Incident Log"
        message={`Are you sure you want to delete the outage report ${deletingOutage?.id} for ${deletingOutage?.location.village}? This action is irreversible.`}
        confirmText="Permanently Delete"
        cancelText="Discard"
        loading={editLoading}
        variant="danger"
      />

      {/* RESOLVE CONFIRMATION DIALOG */}
      <ConfirmDialog
        isOpen={!!resolvingOutage}
        onClose={() => setResolvingOutage(null)}
        onConfirm={handleResolveConfirm}
        title="Mark Incident Resolved"
        message={`Are you sure you want to quickly mark the outage ${resolvingOutage?.id} at ${resolvingOutage?.location.village} as Restored? Telemetry will notify citizens immediately.`}
        confirmText="Mark Restored"
        cancelText="Cancel"
        loading={editLoading}
        variant="success"
      />
    </div>
  );
}
