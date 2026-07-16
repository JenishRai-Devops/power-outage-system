import React, { useState } from 'react';
import { IoCallOutline, IoMailOutline, IoLocationOutline, IoSendOutline } from 'react-icons/io5';
import Input from '../../components/common/Input';
import Textarea from '../../components/common/Textarea';
import Button from '../../components/common/Button';
import useToast from '../../hooks/useToast';

export default function Contact() {
  const { showToast } = useToast();

  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (field, val) => {
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = 'Invalid email address';
    }
    if (!form.phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (!/^\+?([0-9]{2})?[-. ]?([0-9]{5})[-. ]?([0-9]{5})$/.test(form.phone.trim().replace(/\s+/g, ''))) {
      errs.phone = 'Enter a valid 10-digit number';
    }
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Message details are required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Please correct the validation errors', 'error');
      return;
    }

    setLoading(true);
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 850));
    setLoading(false);
    
    showToast('Inquiry submitted successfully! A grid representative will review it shortly.', 'success');
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 pb-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
          Emergency Support & Inquiries
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Get in touch with our operations desk, file grid complaints, or report regional issues.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column - Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-6 space-y-6 transition-colors">
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Operations Control HQ
            </h3>

            <div className="space-y-4">
              {/* Card 1 */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-xl shrink-0">
                  <IoCallOutline className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    Emergency Outage Line (24/7)
                  </h4>
                  <p className="text-base font-black text-red-650 dark:text-red-400 mt-0.5">
                    1912 <span className="text-xs text-gray-500 font-medium">(Toll Free)</span>
                  </p>
                  <p className="text-xs text-gray-505 dark:text-gray-400">
                    Call directly for sparks, snapped lines, or fires.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 rounded-xl shrink-0">
                  <IoMailOutline className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    Electronic Mailbox
                  </h4>
                  <p className="text-xs font-bold text-gray-850 dark:text-gray-200 mt-1">
                    support@powerwatch.gov.in
                  </p>
                  <p className="text-xs text-gray-505 dark:text-gray-400">
                    For billing queries, new connection checks.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 rounded-xl shrink-0">
                  <IoLocationOutline className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    Headquarters
                  </h4>
                  <p className="text-xs font-bold text-gray-850 dark:text-gray-200 mt-1 leading-normal">
                    Urja Bhavan, Station Road, Surat, Gujarat - 395003
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-6 sm:p-8 space-y-4 text-left transition-colors"
          >
            <h3 className="text-base font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3">
              File Grid Feedback or Inquiry
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                error={errors.name}
                placeholder="e.g. R. K. Sharma"
                disabled={loading}
              />
              <Input
                label="Phone Number"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                error={errors.phone}
                placeholder="e.g. 9876543210"
                disabled={loading}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Email Address"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                error={errors.email}
                placeholder="e.g. sharma@gmail.com"
                type="email"
                disabled={loading}
              />
              <Input
                label="Inquiry Subject"
                value={form.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                error={errors.subject}
                placeholder="e.g. Low voltage issue"
                disabled={loading}
              />
            </div>

            <Textarea
              label="Detailed Message / Location Details"
              value={form.message}
              onChange={(e) => handleChange('message', e.target.value)}
              error={errors.message}
              placeholder="Provide exact address details, transformer reference if any..."
              rows={4}
              disabled={loading}
            />

            <div className="pt-2 text-right">
              <Button
                type="submit"
                variant="primary"
                loading={loading}
                icon={IoSendOutline}
                iconPosition="right"
                className="w-full sm:w-auto"
              >
                Submit Inquiry
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
