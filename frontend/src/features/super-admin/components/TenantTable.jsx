'use client';

import { useState } from 'react';
import Modal from './Modal';

export default function TenantTable({
  tenants,
  onEditPlan,
  onSuspend,
  onImpersonate,
  loading = false,
}) {
  const [selectedTenant, setSelectedTenant] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [showPlanModal, setShowPlanModal] = useState(false);

  const handleEditPlan = (tenant) => {
    setSelectedTenant(tenant);
    setSelectedPlan(tenant.plan);
    setShowPlanModal(true);
  };

  const handleSavePlan = () => {
    onEditPlan(selectedTenant.tenant_id, selectedPlan);
    setShowPlanModal(false);
  };

  if (loading) {
    return <div className="text-center py-8 text-gray-500">Loading tenants...</div>;
  }

  if (!tenants || tenants.length === 0) {
    return <div className="text-center py-8 text-gray-500">No tenants found</div>;
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                Hotel Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                Owner
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                Plan
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                Status
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                Billing Date
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-600">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {tenants.map((tenant) => (
              <tr key={tenant.tenant_id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={tenant.logo_url}
                      alt={tenant.hotel_name}
                      className="w-10 h-10 rounded object-cover"
                    />
                    <span className="font-medium text-gray-900">
                      {tenant.hotel_name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-700">{tenant.owner_name}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {tenant.plan}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      tenant.status === 'Active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {tenant.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-700">
                  {new Date(tenant.next_billing_date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => handleEditPlan(tenant)}
                      className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                    >
                      Edit Plan
                    </button>
                    <button
                      onClick={() => onSuspend(tenant.tenant_id)}
                      className={`px-3 py-1 text-xs rounded transition ${
                        tenant.status === 'Active'
                          ? 'bg-red-500 text-white hover:bg-red-600'
                          : 'bg-green-500 text-white hover:bg-green-600'
                      }`}
                    >
                      {tenant.status === 'Active' ? 'Suspend' : 'Activate'}
                    </button>
                    <button
                      onClick={() => onImpersonate(tenant.tenant_id)}
                      className="px-3 py-1 text-xs bg-purple-500 text-white rounded hover:bg-purple-600 transition"
                    >
                      Login as Tenant
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showPlanModal && (
        <Modal title="Edit Tenant Plan" onClose={() => setShowPlanModal(false)}>
          <div className="space-y-4">
            <p className="text-gray-600">
              Change plan for <strong>{selectedTenant?.hotel_name}</strong>
            </p>
            <select
              value={selectedPlan}
              onChange={(e) => setSelectedPlan(e.target.value)}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Bronze">Bronze ($99/mo)</option>
              <option value="Silver">Silver ($249/mo)</option>
              <option value="Gold">Gold ($599/mo)</option>
            </select>
            <div className="flex gap-3 justify-end pt-4">
              <button
                onClick={() => setShowPlanModal(false)}
                className="px-4 py-2 border rounded hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePlan}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
