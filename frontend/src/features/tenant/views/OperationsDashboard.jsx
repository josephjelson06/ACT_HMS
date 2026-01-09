'use client';

import { useState, useEffect } from 'react';
import { mockTenantApi } from '../services/mockTenantApi';
import PermissionGate from '../components/PermissionGate';

export default function OperationsDashboard() {
    const [bookings, setBookings] = useState([]);
    const [stats, setStats] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [checkInLoading, setCheckInLoading] = useState(null);
    const [showCheckedOut, setShowCheckedOut] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [bookingsData, statsData] = await Promise.all([
                mockTenantApi.getBookings(),
                mockTenantApi.getDashboardStats(),
            ]);
            setBookings(bookingsData);
            setStats(statsData);
        } catch (error) {
            console.error('Error loading data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async () => {
        if (!searchQuery.trim()) {
            setSearchResults([]);
            return;
        }
        const results = await mockTenantApi.searchGuests(searchQuery);
        setSearchResults(results);
    };

    const handleCheckIn = async (bookingId) => {
        try {
            setCheckInLoading(bookingId);
            await mockTenantApi.checkInGuest(bookingId);
            await loadData();
            alert('Guest checked in successfully!');
        } catch (error) {
            console.error('Error checking in:', error);
            alert('Failed to check in guest');
        } finally {
            setCheckInLoading(null);
        }
    };

    const handleCheckout = async (bookingId) => {
        try {
            setLoading(true);
            const booking = await mockTenantApi.getBooking(bookingId);
            if (booking) {
                // Find the room and remove guest
                const rooms = await mockTenantApi.getRooms();
                const room = rooms.find((r) => r.number === booking.roomNumber);
                if (room) {
                    await mockTenantApi.removeGuestFromRoom(room.id);
                }
                // Update booking status
                booking.status = 'checked_out';
            }
            // Small delay to ensure state updates
            await new Promise(resolve => setTimeout(resolve, 100));
            // Reload all data to refresh stats and bookings
            await loadData();
            alert('Guest checked out successfully! Room marked as dirty.');
        } catch (error) {
            console.error('Error checking out:', error);
            alert('Failed to checkout guest');
        } finally {
            setLoading(false);
        }
    };

    const statusColors = {
        confirmed: 'bg-blue-100 text-blue-800',
        checked_in: 'bg-green-100 text-green-800',
        checked_out: 'bg-gray-100 text-gray-800',
    };

    // Split bookings
    const activeBookings = bookings.filter((b) => b.status !== 'checked_out');
    const checkedOutBookings = bookings.filter((b) => b.status === 'checked_out');

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-gray-500">Loading operations dashboard...</div>
            </div>
        );
    }

    return (
        <PermissionGate permission="operations">
            <div className="space-y-6">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Operations Dashboard</h2>
                    <p className="text-gray-600 mt-1">Manage bookings and guest check-ins</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
                        <p className="text-gray-600 text-sm font-medium">Total Rooms</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{stats?.totalRooms}</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
                        <p className="text-gray-600 text-sm font-medium">Occupied</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{stats?.occupiedRooms}</p>
                        <p className="text-sm text-green-600 mt-1">{stats?.occupancyRate}% occupancy</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-amber-500">
                        <p className="text-gray-600 text-sm font-medium">Today Check-Ins</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{stats?.todayCheckIns}</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
                        <p className="text-gray-600 text-sm font-medium">Today Check-Outs</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{stats?.todayCheckOuts}</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-emerald-500">
                        <p className="text-gray-600 text-sm font-medium">Today's Revenue</p>
                        <p className="text-3xl font-bold text-emerald-600 mt-2">${stats?.todaysRevenue || 0}</p>
                        <p className="text-xs text-gray-500 mt-1">From check-ins</p>
                    </div>
                </div>

                {/* Guest Search */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Guest Search</h3>
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            placeholder="Search by name, email, or room number..."
                            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <button
                            onClick={handleSearch}
                            className="px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
                        >
                            Search
                        </button>
                    </div>

                    {searchResults.length > 0 && (
                        <div className="mt-4 space-y-2">
                            {searchResults.map((result) => (
                                <div key={result.id} className="p-3 bg-gray-50 rounded border">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium text-gray-900">{result.guestName}</p>
                                            <p className="text-sm text-gray-600">
                                                Room {result.roomNumber} • {result.guestEmail}
                                            </p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[result.status]}`}>
                                            {result.status.replace('_', ' ')}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Active Bookings List */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="px-6 py-4 border-b">
                        <h3 className="text-lg font-semibold text-gray-900">Active Bookings</h3>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Guest</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Room</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Check-In</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Check-Out</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-600">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {activeBookings.map((booking) => (
                                    <tr key={booking.id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="font-medium text-gray-900">{booking.guestName}</p>
                                                <p className="text-sm text-gray-500">{booking.guestEmail}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-medium text-gray-900">{booking.roomNumber}</span>
                                            <span className="text-sm text-gray-500 ml-2">({booking.roomType})</span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-700">{booking.checkInDate}</td>
                                        <td className="px-6 py-4 text-gray-700">{booking.checkOutDate}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[booking.status]}`}>
                                                {booking.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            {booking.status === 'confirmed' && (
                                                <button
                                                    onClick={() => handleCheckIn(booking.id)}
                                                    disabled={checkInLoading === booking.id}
                                                    className="px-3 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600 transition disabled:opacity-50"
                                                >
                                                    {checkInLoading === booking.id ? 'Processing...' : 'Check In'}
                                                </button>
                                            )}
                                            {booking.status === 'checked_in' && (
                                                <button
                                                    onClick={() => handleCheckout(booking.id)}
                                                    className="px-3 py-1 text-xs bg-orange-500 text-white rounded hover:bg-orange-600 transition"
                                                >
                                                    Checkout
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Checked-Out Guests Section */}
                {checkedOutBookings.length > 0 && (
                    <div className="bg-white rounded-lg shadow overflow-hidden">
                        <div className="px-6 py-4 border-b flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-gray-900">Checked-Out Guests</h3>
                            <button
                                onClick={() => setShowCheckedOut(!showCheckedOut)}
                                className="text-sm text-indigo-600 hover:text-indigo-800"
                            >
                                {showCheckedOut ? 'Hide' : 'Show'} ({checkedOutBookings.length})
                            </button>
                        </div>

                        {showCheckedOut && (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50 border-b">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Guest</th>
                                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Room</th>
                                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Check-In</th>
                                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Check-Out</th>
                                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {checkedOutBookings.map((booking) => (
                                            <tr key={booking.id} className="hover:bg-gray-50 transition">
                                                <td className="px-6 py-4">
                                                    <div>
                                                        <p className="font-medium text-gray-900">{booking.guestName}</p>
                                                        <p className="text-sm text-gray-500">{booking.guestEmail}</p>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="font-medium text-gray-900">{booking.roomNumber}</span>
                                                    <span className="text-sm text-gray-500 ml-2">({booking.roomType})</span>
                                                </td>
                                                <td className="px-6 py-4 text-gray-700">{booking.checkInDate}</td>
                                                <td className="px-6 py-4 text-gray-700">{booking.checkOutDate}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[booking.status]}`}>
                                                        {booking.status.replace('_', ' ')}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </PermissionGate>
    );
}
