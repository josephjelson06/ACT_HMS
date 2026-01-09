'use client';

import { useState, useEffect } from 'react';
import AdminLayout from '@/features/super-admin/layouts/AdminLayout';
import StatCard from '@/features/super-admin/components/StatCard';
import Chart from '@/features/super-admin/components/Chart';
import { mockApiService } from '@/features/super-admin/services/mockApi';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        setLoading(true);
        const data = await mockApiService.getStats();
        setStats(data);
        setError(null);
      } catch (err) {
        setError('Failed to load statistics');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const data = await mockApiService.getStats();
      setStats(data);
      setError(null);
    } catch (err) {
      setError('Failed to refresh data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Welcome to the Hotel Management System Super Admin Portal
            </p>
          </div>
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        {loading && !stats ? (
          <div className="text-center py-8 text-gray-500">Loading statistics...</div>
        ) : stats ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Total MRR"
                value={`$${stats.mrr.toLocaleString()}`}
                icon="💰"
                change="+12% from last month"
                changeType="positive"
              />
              <StatCard
                title="Active Tenants"
                value={stats.activeTenants}
                icon="🏢"
                change="+5 this month"
                changeType="positive"
              />
              <StatCard
                title="Churn Rate"
                value={`${stats.churnRate}%`}
                icon="📉"
                change="+1% from last month"
                changeType="negative"
              />
              <StatCard
                title="Trial Users"
                value={stats.trialUsers}
                icon="👥"
                change="2 converting today"
                changeType="positive"
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Chart
                title="Revenue Trend (Last 6 Months)"
                data={stats.revenueTrend}
                type="revenue"
              />
              <Chart
                title="New Signups (Last 5 Weeks)"
                data={stats.signupsTrend}
                type="signups"
              />
            </div>
          </>
        ) : null}
      </div>
    </AdminLayout>
  );
}
