'use client';

import { useState } from 'react';
import AdminLayout from '@/features/super-admin/layouts/AdminLayout';
import Modal from '@/features/super-admin/components/Modal';
import { mockApiService } from '@/features/super-admin/services/mockApi';

export default function OnboardPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successData, setSuccessData] = useState(null);

  const [formData, setFormData] = useState({
    hotel_name: '',
    subdomain: '',
    owner_name: '',
    email: '',
    password: '',
    passwordConfirm: '',
    plan: 'Silver',
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.hotel_name.trim()) {
      newErrors.hotel_name = 'Hotel name is required';
    }
    if (!formData.subdomain.trim()) {
      newErrors.subdomain = 'Subdomain is required';
    } else if (!/^[a-z0-9-]+$/.test(formData.subdomain)) {
      newErrors.subdomain =
        'Subdomain can only contain lowercase letters, numbers, and hyphens';
    }
    if (!formData.owner_name.trim()) {
      newErrors.owner_name = 'Owner name is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.passwordConfirm) {
      newErrors.passwordConfirm = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    }
  };

  const handlePrevious = () => {
    setStep(Math.max(1, step - 1));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await mockApiService.createTenant({
        hotel_name: formData.hotel_name,
        owner_name: formData.owner_name,
        email: formData.email,
        plan: formData.plan,
        next_billing_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split('T')[0],
      });
      setSuccessData(result);
    } catch (err) {
      setError('Failed to create tenant. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (successData) {
    return (
      <AdminLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Onboard Tenant</h1>
            <p className="text-gray-600 mt-1">Create new tenant accounts</p>
          </div>

          <div className="bg-white rounded-lg shadow p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">✓</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Tenant Created Successfully!
            </h2>
            <p className="text-gray-600 mb-6">
              {successData.hotel_name} has been onboarded to the system.
            </p>

            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left max-w-md mx-auto">
              <p className="text-sm text-gray-600 mb-2">
                <span className="font-semibold">Hotel Name:</span>{' '}
                {successData.hotel_name}
              </p>
              <p className="text-sm text-gray-600 mb-2">
                <span className="font-semibold">Owner:</span>{' '}
                {successData.owner_name}
              </p>
              <p className="text-sm text-gray-600 mb-2">
                <span className="font-semibold">Plan:</span> {successData.plan}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Status:</span>{' '}
                {successData.status}
              </p>
            </div>

            <button
              onClick={() => {
                setStep(1);
                setFormData({
                  hotel_name: '',
                  subdomain: '',
                  owner_name: '',
                  email: '',
                  password: '',
                  passwordConfirm: '',
                  plan: 'Silver',
                });
                setSuccessData(null);
                setErrors({});
              }}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Onboard Another Tenant
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Onboard Tenant</h1>
          <p className="text-gray-600 mt-1">Create new tenant accounts</p>
        </div>

        <div className="bg-white rounded-lg shadow p-8 max-w-2xl">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    s <= step
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {s}
                </div>
                {s < 4 && (
                  <div
                    className={`w-20 h-1 ${
                      s < step ? 'bg-blue-500' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {error && (
            <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg mb-4">
              {error}
            </div>
          )}

          {/* Step 1: Hotel Details */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Hotel Information
              </h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hotel Name
                </label>
                <input
                  type="text"
                  name="hotel_name"
                  value={formData.hotel_name}
                  onChange={handleInputChange}
                  placeholder="e.g., Grand Plaza Hotel"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.hotel_name ? 'border-red-500' : ''
                  }`}
                />
                {errors.hotel_name && (
                  <p className="text-red-500 text-sm mt-1">{errors.hotel_name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subdomain
                </label>
                <div className="flex">
                  <input
                    type="text"
                    name="subdomain"
                    value={formData.subdomain}
                    onChange={handleInputChange}
                    placeholder="e.g., grand-plaza"
                    className={`flex-1 px-4 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.subdomain ? 'border-red-500' : ''
                    }`}
                  />
                  <span className="px-4 py-2 bg-gray-100 border border-l-0 rounded-r-lg text-gray-600">
                    .hms.local
                  </span>
                </div>
                {errors.subdomain && (
                  <p className="text-red-500 text-sm mt-1">{errors.subdomain}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Owner Name
                </label>
                <input
                  type="text"
                  name="owner_name"
                  value={formData.owner_name}
                  onChange={handleInputChange}
                  placeholder="e.g., John Smith"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.owner_name ? 'border-red-500' : ''
                  }`}
                />
                {errors.owner_name && (
                  <p className="text-red-500 text-sm mt-1">{errors.owner_name}</p>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Admin Credentials */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Admin Credentials
              </h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g., admin@hotel.com"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.email ? 'border-red-500' : ''
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Minimum 6 characters"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.password ? 'border-red-500' : ''
                  }`}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="passwordConfirm"
                  value={formData.passwordConfirm}
                  onChange={handleInputChange}
                  placeholder="Re-enter password"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.passwordConfirm ? 'border-red-500' : ''
                  }`}
                />
                {errors.passwordConfirm && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.passwordConfirm}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Plan Selection */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Select Plan
              </h2>
              <p className="text-gray-600 mb-6">
                Choose the perfect plan for {formData.hotel_name}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['Bronze', 'Silver', 'Gold'].map((plan) => (
                  <div
                    key={plan}
                    onClick={() => setFormData((prev) => ({ ...prev, plan }))}
                    className={`p-6 border-2 rounded-lg cursor-pointer transition ${
                      formData.plan === plan
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <h3 className="font-semibold text-lg mb-2">{plan}</h3>
                    <p className="text-sm text-gray-600">
                      {plan === 'Bronze' && '$99/month • Up to 50 rooms'}
                      {plan === 'Silver' && '$249/month • Up to 200 rooms'}
                      {plan === 'Gold' && '$599/month • Up to 1000 rooms'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Review & Confirm
              </h2>

              <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Hotel Name</p>
                  <p className="font-semibold text-gray-900">
                    {formData.hotel_name}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Owner Name</p>
                  <p className="font-semibold text-gray-900">
                    {formData.owner_name}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Admin Email</p>
                  <p className="font-semibold text-gray-900">{formData.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Selected Plan</p>
                  <p className="font-semibold text-gray-900">{formData.plan}</p>
                </div>
              </div>

              <p className="text-sm text-gray-600">
                By confirming, you agree to create this tenant account with the
                above information.
              </p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 justify-between mt-8">
            <button
              onClick={handlePrevious}
              disabled={step === 1}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 transition disabled:opacity-50"
            >
              Previous
            </button>

            <button
              onClick={
                step === 4
                  ? handleSubmit
                  : handleNext
              }
              disabled={loading}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
            >
              {loading
                ? 'Creating...'
                : step === 4
                  ? 'Create Tenant'
                  : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
