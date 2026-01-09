'use client';

import { useState, useEffect } from 'react';
import AdminLayout from '@/features/super-admin/layouts/AdminLayout';
import TenantTable from '@/features/super-admin/components/TenantTable';
import { mockApiService } from '@/features/super-admin/services/mockApi';

export default function TenantsPage() {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    loadTenants();
  }, []);

  const loadTenants = async () => {
    try {
      setLoading(true);
      const data = await mockApiService.getTenants();
      setTenants(data);
      setError(null);
    } catch (err) {
      setError('Failed to load tenants');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditPlan = async (tenantId, newPlan) => {
    try {
      await mockApiService.updateTenant(tenantId, { plan: newPlan });
      setNotification({
        type: 'success',
        message: 'Plan updated successfully',
      });
      loadTenants();
      setTimeout(() => setNotification(null), 3000);
    } catch (err) {
      setNotification({
        type: 'error',
        message: 'Failed to update plan',
      });
    }
  };

  const handleSuspend = async (tenantId) => {
    try {
      await mockApiService.toggleTenantStatus(tenantId);
      setNotification({
        type: 'success',
        message: 'Tenant status updated',
      });
      loadTenants();
      setTimeout(() => setNotification(null), 3000);
    } catch (err) {
      setNotification({
        type: 'error',
        message: 'Failed to update status',
      });
    }
  };

  const handleImpersonate = async (tenantId) => {
    try {
      const result = await mockApiService.impersonateTenant(tenantId);
      if (result.success) {
        setNotification({
          type: 'success',
          message: result.message,
        });
        // In a real app, this would redirect to the tenant portal
        alert(
          `Redirecting to: ${result.redirectUrl}\n\nIn production, you would be logged in to the tenant portal.`
        );
      }
    } catch (err) {
      setNotification({
        type: 'error',
        message: 'Failed to impersonate tenant',
      });
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tenant Registry</h1>
          <p className="text-gray-600 mt-1">
            Manage all hotel tenants and their subscriptions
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

        {/* Table */}
        <TenantTable
          tenants={tenants}
          loading={loading}
          onEditPlan={handleEditPlan}
          onSuspend={handleSuspend}
          onImpersonate={handleImpersonate}
        />
      </div>
    </AdminLayout>
  );
}
