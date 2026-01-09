'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { mockAuthApi } from '../services/mockAuthApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for existing session on mount
    useEffect(() => {
        const checkSession = async () => {
            try {
                const token = localStorage.getItem('auth_token');
                if (token) {
                    const result = await mockAuthApi.verifyToken(token);
                    if (result.valid) {
                        setUser(result.user);
                    } else {
                        localStorage.removeItem('auth_token');
                    }
                }
            } catch (error) {
                console.error('Session check failed:', error);
                localStorage.removeItem('auth_token');
            } finally {
                setLoading(false);
            }
        };

        checkSession();
    }, []);

    const login = async (email, password) => {
        try {
            const response = await mockAuthApi.login(email, password);

            // Store token and user data
            localStorage.setItem('auth_token', response.token);
            setUser(response.user);

            return { success: true, user: response.user };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const logout = async () => {
        try {
            await mockAuthApi.logout();
            localStorage.removeItem('auth_token');
            setUser(null);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const value = {
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
        isSuperAdmin: user?.type === 'super_admin',
        isTenant: user?.type === 'tenant',
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}
