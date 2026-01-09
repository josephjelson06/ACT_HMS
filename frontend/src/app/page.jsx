'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800">
      <div className="text-center text-white">
        <h1 className="text-5xl font-bold mb-4">Hotel Management System</h1>
        <p className="text-xl mb-8">Super Admin Portal</p>
        <Link
          href="/admin/dashboard"
          className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Enter Admin Portal
        </Link>
      </div>
    </div>
  );
}
