'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/features/auth/context/AuthContext';
import { TenantAuthProvider } from '@/features/tenant/context/TenantAuthContext';

export default function TenantRootLayout({ children }) {
    const router = useRouter();
    const { user, loading, isAuthenticated, isTenant } = useAuth();

    useEffect(() => {
        if (!loading) {
            if (!isAuthenticated) {
                // Not logged in - redirect to login
                router.push('/login');
            } else if (!isTenant) {
                // Logged in but not tenant user - show unauthorized
                router.push('/unauthorized?from=tenant');
            }
        }
    }, [loading, isAuthenticated, isTenant, router]);

    // Show loading while checking auth
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-gray-500">Loading...</div>
            </div>
        );
    }

    // Only render if authenticated and is tenant
    if (!isAuthenticated || !isTenant) {
        return null;
    }

    return (
        <TenantAuthProvider>
            {children}
        </TenantAuthProvider>
    );
}
