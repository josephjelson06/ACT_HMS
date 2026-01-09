'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTenantAuth } from '../context/TenantAuthContext';

export default function TenantSidebar() {
    const pathname = usePathname();
    const { currentUser, canAccess } = useTenantAuth();

    const isActive = (path) => pathname === path;

    const navItems = [
        {
            label: 'Operations',
            href: '/tenant/dashboard',
            icon: '📊',
            permission: 'operations',
        },
        {
            label: 'Housekeeping',
            href: '/tenant/housekeeping',
            icon: '🧹',
            permission: 'housekeeping',
        },
        {
            label: 'HR & Staff',
            href: '/tenant/hr',
            icon: '👥',
            permission: 'hr',
        },
        {
            label: 'Configuration',
            href: '/tenant/config',
            icon: '⚙️',
            permission: 'config',
        },
        {
            label: 'Reports',
            href: '/tenant/reports',
            icon: '📈',
            permission: 'reports',
        },
    ];

    // Filter nav items based on permissions
    const visibleNavItems = navItems.filter((item) => canAccess(item.permission));

    return (
        <aside className="w-64 bg-gradient-to-b from-indigo-900 to-indigo-800 text-white h-screen overflow-y-auto fixed left-0 top-0">
            <div className="p-6">
                <h2 className="text-2xl font-bold mb-1">Hotel Portal</h2>
                <p className="text-indigo-300 text-sm">{currentUser.name}</p>
                <p className="text-indigo-400 text-xs mt-1">
                    {currentUser.role === 'manager' && 'Manager'}
                    {currentUser.role === 'front_desk' && 'Front Desk'}
                    {currentUser.role === 'housekeeping' && 'Housekeeping'}
                </p>
            </div>

            <nav className="mt-2">
                {visibleNavItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 px-6 py-3 transition border-l-4 ${isActive(item.href)
                            ? 'bg-indigo-700 border-indigo-400 text-white'
                            : 'border-transparent hover:bg-indigo-700/50'
                            }`}
                    >
                        <span className="text-xl">{item.icon}</span>
                        <span className="font-medium">{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="absolute bottom-6 left-6 right-6 p-4 bg-indigo-700/50 rounded-lg">
                <p className="text-xs text-indigo-300 font-semibold">QUICK INFO</p>
                <p className="text-sm text-indigo-200 mt-2">
                    {currentUser.role === 'manager' && 'Full access to all hotel operations'}
                    {currentUser.role === 'front_desk' && 'Manage bookings and guest check-ins'}
                    {currentUser.role === 'housekeeping' && 'Update room cleaning status'}
                </p>
            </div>
        </aside>
    );
}
