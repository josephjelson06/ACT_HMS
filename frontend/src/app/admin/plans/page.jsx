'use client';

import { useState, useEffect } from 'react';
import AdminLayout from '@/features/super-admin/layouts/AdminLayout';
import PlanCard from '@/features/super-admin/components/PlanCard';
import { mockApiService } from '@/features/super-admin/services/mockApi';

export default function PlansPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      setLoading(true);
      const data = await mockApiService.getPlans();
      setPlans(data);
      setError(null);
    } catch (err) {
      setError('Failed to load plans');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlan = async (planId, updatedData) => {
    try {
      setSaving(planId);
      await mockApiService.updatePlan(planId, updatedData);
      setNotification({
        type: 'success',
        message: 'Plan updated successfully',
      });
      loadPlans();
      setTimeout(() => setNotification(null), 3000);
    } catch (err) {
      setNotification({
        type: 'error',
        message: 'Failed to save plan',
      });
      console.error(err);
    } finally {
      setSaving(null);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Subscription Plans</h1>
          <p className="text-gray-600 mt-1">
            Manage and configure pricing and features for all subscription plans
          </p>
        </div>

        {error && (
          <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {notification && (
          <div
            className={`p-4 border rounded-lg ${
              notification.type === 'success'
                ? 'bg-green-100 border-green-400 text-green-700'
                : 'bg-red-100 border-red-400 text-red-700'
            }`}
          >
            {notification.message}
          </div>
        )}

        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading plans...</div>
        ) : (
          <>
            {/* Info Card */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-900">
                <span className="font-semibold">ℹ️ Note:</span> Plans are ordered
                from basic to premium. Price and feature limits scale accordingly.
                New tenants can select any plan during onboarding.
              </p>
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <PlanCard
                  key={plan.plan_id}
                  plan={plan}
                  onSave={handleSavePlan}
                  saving={saving === plan.plan_id}
                />
              ))}
            </div>

            {/* Additional Info */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Plan Comparison
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600">
                        Feature
                      </th>
                      {plans.map((plan) => (
                        <th
                          key={plan.plan_id}
                          className="px-4 py-2 text-center text-sm font-semibold text-gray-600"
                        >
                          {plan.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">
                        Price
                      </td>
                      {plans.map((plan) => (
                        <td
                          key={plan.plan_id}
                          className="px-4 py-3 text-center text-sm text-gray-700"
                        >
                          ${plan.price}/mo
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">
                        Max Rooms
                      </td>
                      {plans.map((plan) => (
                        <td
                          key={plan.plan_id}
                          className="px-4 py-3 text-center text-sm text-gray-700"
                        >
                          {plan.max_rooms}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">
                        Max Staff
                      </td>
                      {plans.map((plan) => (
                        <td
                          key={plan.plan_id}
                          className="px-4 py-3 text-center text-sm text-gray-700"
                        >
                          {plan.max_staff}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
