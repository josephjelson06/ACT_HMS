'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/features/auth/context/AuthContext';

export default function AdminRootLayout({ children }) {
  const router = useRouter();
  const { user, loading, isAuthenticated, isSuperAdmin } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        // Not logged in - redirect to login
        router.push('/login');
      } else if (!isSuperAdmin) {
        // Logged in but not super admin - show unauthorized
        router.push('/unauthorized?from=admin');
      }
    }
  }, [loading, isAuthenticated, isSuperAdmin, router]);

  // Show loading while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  // Only render if authenticated and is super admin
  if (!isAuthenticated || !isSuperAdmin) {
    return null;
  }

  return children;
}
