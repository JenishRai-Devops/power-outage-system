import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { IoFlash, IoEyeOutline, IoEyeOffOutline, IoPersonOutline, IoLockClosedOutline } from 'react-icons/io5';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function TechnicianLogin() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [errors, setErrors] = useState({});
  const [authLoading, setAuthLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!employeeId.trim()) {
      errs.employeeId = 'Employee ID is required';
    } else if (employeeId.trim().length < 4) {
      errs.employeeId = 'ID must be at least 4 characters';
    }
    if (!password) {
      errs.password = 'Password is required';
    } else if (password.length < 4) {
      errs.password = 'Password must be at least 4 characters';
    }
    return errs;
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Validation failed. Check your inputs.', 'error');
      return;
    }

    setAuthLoading(true);
    try {
      await login(employeeId, password);
      showToast('Successfully authenticated as technician', 'success');
      navigate('/technician');
    } catch (err) {
      showToast(err.message || 'Authentication failed', 'error');
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl shadow-xl overflow-hidden p-6 sm:p-8 space-y-6 text-left transition-colors">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="p-3 rounded-2xl bg-primary-600 text-white shadow-lg shadow-primary-500/20">
            <IoFlash className="w-8 h-8 text-secondary-300 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-black text-gray-900 dark:text-white">
              Technician Portal Login
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Authorized personnel only. Access grid control services.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <Input
            label="Employee ID"
            placeholder="e.g. TECH-102"
            value={employeeId}
            onChange={(e) => {
              setEmployeeId(e.target.value);
              if (errors.employeeId) setErrors((prev) => ({ ...prev, employeeId: null }));
            }}
            leftIcon={IoPersonOutline}
            error={errors.employeeId}
            disabled={authLoading}
          />

          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
            }}
            leftIcon={IoLockClosedOutline}
            rightIcon={showPassword ? IoEyeOffOutline : IoEyeOutline}
            onRightIconClick={() => setShowPassword(!showPassword)}
            error={errors.password}
            disabled={authLoading}
          />

          {/* Remember me & Forgot Password */}
          <div className="flex items-center justify-between text-xs pt-1 select-none">
            <label className="flex items-center gap-2 text-gray-650 dark:text-gray-400 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 dark:border-gray-800 text-primary-650 focus:ring-primary-500 cursor-pointer bg-white dark:bg-gray-900"
              />
              <span>Remember me</span>
            </label>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                showToast('Contact administrator at admin@powerwatch.gov.in to reset credentials.', 'info');
              }}
              className="font-bold text-primary-600 hover:text-primary-750 dark:text-primary-400 hover:underline"
            >
              Forgot Password?
            </a>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full py-3 mt-2"
            loading={authLoading}
          >
            Authenticate Crew Member
          </Button>
        </form>

        <div className="pt-2 text-center text-[10px] text-gray-450">
          <p>Demo accounts: <strong className="text-gray-600 dark:text-gray-300">TECH-101</strong>, <strong className="text-gray-600 dark:text-gray-300">TECH-102</strong>, <strong className="text-gray-600 dark:text-gray-300">TECH-103</strong></p>
          <p className="mt-1">Any non-empty ID and password will authorize access.</p>
        </div>
      </div>
    </div>
  );
}
