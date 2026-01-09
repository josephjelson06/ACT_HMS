'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/features/auth/context/AuthContext';
import { mockAuthApi } from '@/features/auth/services/mockAuthApi';

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showDemoUsers, setShowDemoUsers] = useState(true);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const result = await login(email, password);

            if (result.success) {
                // Redirect based on user type
                if (result.user.type === 'super_admin') {
                    router.push('/admin/dashboard');
                } else if (result.user.type === 'tenant') {
                    router.push('/tenant/dashboard');
                }
            } else {
                setError(result.error || 'Login failed');
            }
        } catch (err) {
            setError('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    const handleDemoLogin = (demoEmail, demoPassword) => {
        setEmail(demoEmail);
        setPassword(demoPassword);
    };

    const demoUsers = mockAuthApi.getDemoUsers();

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-4">
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Login Form */}
                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
                        <p className="text-gray-600">Sign in to access your portal</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="Enter your password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <button
                            onClick={() => setShowDemoUsers(!showDemoUsers)}
                            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                        >
                            {showDemoUsers ? 'Hide' : 'Show'} Demo Credentials
                        </button>
                    </div>
                </div>

                {/* Demo Users Panel */}
                {showDemoUsers && (
                    <div className="bg-white rounded-2xl shadow-2xl p-8">
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Demo Accounts</h2>
                            <p className="text-sm text-gray-600">Click any account to auto-fill credentials</p>
                        </div>

                        <div className="space-y-3">
                            {/* Super Admin */}
                            <div className="border-2 border-purple-200 rounded-lg p-4 bg-purple-50">
                                <h3 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
                                    <span className="text-xl">👑</span>
                                    Super Admin Portal
                                </h3>
                                <button
                                    onClick={() => handleDemoLogin(demoUsers[0].email, demoUsers[0].password)}
                                    className="w-full text-left p-3 bg-white rounded border hover:border-purple-400 hover:shadow transition"
                                >
                                    <p className="font-medium text-gray-900">{demoUsers[0].name}</p>
                                    <p className="text-sm text-gray-600">{demoUsers[0].email}</p>
                                    <p className="text-xs text-gray-500 mt-1">Password: {demoUsers[0].password}</p>
                                </button>
                            </div>

                            {/* Tenant Users */}
                            <div className="border-2 border-indigo-200 rounded-lg p-4 bg-indigo-50">
                                <h3 className="font-semibold text-indigo-900 mb-3 flex items-center gap-2">
                                    <span className="text-xl">🏨</span>
                                    Hotel Portal (Tenant)
                                </h3>
                                <div className="space-y-2">
                                    {demoUsers.slice(1).map((user, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleDemoLogin(user.email, user.password)}
                                            className="w-full text-left p-3 bg-white rounded border hover:border-indigo-400 hover:shadow transition"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium text-gray-900">{user.name}</p>
                                                    <p className="text-sm text-gray-600">{user.email}</p>
                                                    <p className="text-xs text-gray-500 mt-1">Password: {user.password}</p>
                                                </div>
                                                <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-medium">
                                                    {user.role === 'manager' && 'Manager'}
                                                    {user.role === 'front_desk' && 'Front Desk'}
                                                    {user.role === 'housekeeping' && 'Housekeeping'}
                                                </span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-600">
                                <strong>Note:</strong> This is a demo environment with mock authentication.
                                In production, credentials would be securely validated by the backend.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
