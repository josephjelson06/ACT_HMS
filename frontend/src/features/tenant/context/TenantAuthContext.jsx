'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from '@/features/auth/context/AuthContext';

const TenantAuthContext = createContext(null);

// Role definitions with permissions
const ROLES = {
    manager: {
        label: 'Hotel Manager',
        permissions: ['operations', 'housekeeping', 'hr', 'config', 'reports'],
    },
    front_desk: {
        label: 'Front Desk',
        permissions: ['operations'],
    },
    housekeeping: {
        label: 'Housekeeping Staff',
        permissions: ['housekeeping'],
    },
};

export function TenantAuthProvider({ children }) {
    const { user: globalUser } = useAuth();

    // Initialize current user from global auth
    const [currentUser, setCurrentUser] = useState({
        id: globalUser?.id || 'u1',
        name: globalUser?.name || 'User',
        email: globalUser?.email || 'user@hotel.com',
        role: globalUser?.role || 'manager',
    });

    // Sync with global auth user when it changes
    useEffect(() => {
        if (globalUser) {
            setCurrentUser({
                id: globalUser.id,
                name: globalUser.name,
                email: globalUser.email,
                role: globalUser.role || 'manager',
            });
        }
    }, [globalUser]);

    const switchRole = (newRole) => {
        // For demo purposes - allow role switching
        setCurrentUser({ ...currentUser, role: newRole });
    };

    const hasPermission = (permission) => {
        const userRole = ROLES[currentUser.role];
        return userRole?.permissions.includes(permission) || false;
    };

    const canAccess = (view) => {
        return hasPermission(view);
    };

    const value = {
        currentUser,
        switchRole,
        hasPermission,
        canAccess,
        roles: ROLES,
    };

    return (
        <TenantAuthContext.Provider value={value}>
            {children}
        </TenantAuthContext.Provider>
    );
}

export function useTenantAuth() {
    const context = useContext(TenantAuthContext);
    if (!context) {
        throw new Error('useTenantAuth must be used within TenantAuthProvider');
    }
    return context;
}
