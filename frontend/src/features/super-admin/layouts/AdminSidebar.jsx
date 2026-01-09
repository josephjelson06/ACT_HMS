'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  const navItems = [
    {
      label: 'Dashboard',
      href: '/admin/dashboard',
      icon: '📊',
    },
    {
      label: 'Tenant Registry',
      href: '/admin/tenants',
      icon: '🏢',
    },
    {
      label: 'Onboard Tenant',
      href: '/admin/onboard',
      icon: '➕',
    },
    {
      label: 'Plans',
      href: '/admin/plans',
      icon: '💳',
    },
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white h-screen overflow-y-auto fixed left-0 top-0">
      <div className="pt-6">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-6 py-3 transition border-l-4 ${
              isActive(item.href)
                ? 'bg-blue-600 border-blue-400 text-white'
                : 'border-transparent hover:bg-gray-700'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </div>

      <div className="absolute bottom-6 left-6 right-6 p-4 bg-gray-700 rounded-lg">
        <p className="text-xs text-gray-300 font-semibold">QUICK INFO</p>
        <p className="text-sm text-gray-200 mt-2">
          You have admin access to manage all tenants and plans.
        </p>
      </div>
    </aside>
  );
}
