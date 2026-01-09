'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/features/auth/context/AuthContext';
import { useTenantAuth } from '../context/TenantAuthContext';
import TenantSidebar from './TenantSidebar';

export default function TenantLayout({ children }) {
    const router = useRouter();
    const { logout } = useAuth();
    const { currentUser } = useTenantAuth();

    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            <TenantSidebar />

            <div className="flex-1 ml-64">
                {/* Header */}
                <header className="bg-white shadow-sm sticky top-0 z-10">
                    <div className="px-8 py-4 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Hotel Operations</h1>
                            <p className="text-sm text-gray-600">Manage your hotel efficiently</p>
                        </div>

                        {/* User Info & Logout */}
                        <div className="flex items-center gap-4">
                            <div className="text-right">
                                <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                                <p className="text-xs text-gray-500">{currentUser.email}</p>
                                <p className="text-xs text-indigo-600 font-medium mt-0.5">
                                    {currentUser.role === 'manager' && 'Manager'}
                                    {currentUser.role === 'front_desk' && 'Front Desk'}
                                    {currentUser.role === 'housekeeping' && 'Housekeeping'}
                                </p>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm font-medium"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
