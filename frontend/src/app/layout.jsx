'use client';

import './globals.css';
import { AuthProvider } from '@/features/auth/context/AuthContext';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>HMS - Hotel Management System</title>
        <meta name="description" content="Hotel Management System - Super Admin & Tenant Portal" />
      </head>
      <body className="bg-gray-50">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
