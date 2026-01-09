'use client';

import { useRouter } from 'next/navigation';

export default function UnauthorizedPage() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl">🚫</span>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-4">Access Denied</h1>

                <p className="text-gray-600 mb-6">
                    You don't have permission to access this resource.
                </p>

                <div className="space-y-3">
                    <button
                        onClick={() => router.push('/login')}
                        className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
                    >
                        Return to Login
                    </button>

                    <button
                        onClick={() => router.back()}
                        className="w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
                    >
                        Go Back
                    </button>
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600">
                        If you believe this is an error, please contact your system administrator.
                    </p>
                </div>
            </div>
        </div>
    );
}
