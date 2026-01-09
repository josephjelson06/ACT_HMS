'use client';

import { useState, useEffect } from 'react';
import { mockTenantApi } from '../services/mockTenantApi';
import RoomCard from '../components/RoomCard';
import PermissionGate from '../components/PermissionGate';

export default function HousekeepingView() {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterFloor, setFilterFloor] = useState('all');
    const [occupancyFilter, setOccupancyFilter] = useState('all');

    useEffect(() => {
        loadRooms();
    }, []);

    const loadRooms = async () => {
        try {
            setLoading(true);
            const roomsData = await mockTenantApi.getRooms();
            setRooms(roomsData);
        } catch (error) {
            console.error('Error loading rooms:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (roomId, newStatus) => {
        try {
            await mockTenantApi.updateRoomStatus(roomId, newStatus);
            await loadRooms();
        } catch (error) {
            console.error('Error updating room status:', error);
            alert('Failed to update room status');
        }
    };

    const floors = [...new Set(rooms.map((r) => r.floor))].sort();

    // Apply both filters
    const filteredRooms = rooms.filter((r) => {
        const floorMatch = filterFloor === 'all' || r.floor === parseInt(filterFloor);
        const occupancyMatch =
            occupancyFilter === 'all' ||
            (occupancyFilter === 'available' && r.status === 'clean') ||
            (occupancyFilter === 'occupied' && r.status === 'occupied') ||
            (occupancyFilter === 'dirty' && r.status === 'dirty');
        return floorMatch && occupancyMatch;
    });

    const stats = {
        total: rooms.length,
        clean: rooms.filter((r) => r.status === 'clean').length,
        dirty: rooms.filter((r) => r.status === 'dirty').length,
        occupied: rooms.filter((r) => r.status === 'occupied').length,
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-gray-500">Loading housekeeping view...</div>
            </div>
        );
    }

    return (
        <PermissionGate permission="housekeeping">
            <div className="space-y-6">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Housekeeping</h2>
                    <p className="text-gray-600 mt-1">Manage room cleaning status</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white rounded-lg shadow p-4 border-l-4 border-gray-500">
                        <p className="text-gray-600 text-sm font-medium">Total Rooms</p>
                        <p className="text-2xl font-bold text-gray-800 mt-1">{stats.total}</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
                        <p className="text-gray-600 text-sm font-medium">Clean</p>
                        <p className="text-2xl font-bold text-gray-800 mt-1">{stats.clean}</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-4 border-l-4 border-amber-500">
                        <p className="text-gray-600 text-sm font-medium">Dirty</p>
                        <p className="text-2xl font-bold text-gray-800 mt-1">{stats.dirty}</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
                        <p className="text-gray-600 text-sm font-medium">Occupied</p>
                        <p className="text-2xl font-bold text-gray-800 mt-1">{stats.occupied}</p>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="flex items-center gap-4 flex-wrap">
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium text-gray-700">Floor:</label>
                            <select
                                value={filterFloor}
                                onChange={(e) => setFilterFloor(e.target.value)}
                                className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="all">All Floors</option>
                                {floors.map((floor) => (
                                    <option key={floor} value={floor}>
                                        Floor {floor}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium text-gray-700">Occupancy:</label>
                            <select
                                value={occupancyFilter}
                                onChange={(e) => setOccupancyFilter(e.target.value)}
                                className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="all">All Rooms</option>
                                <option value="available">Available</option>
                                <option value="occupied">Occupied</option>
                                <option value="dirty">Dirty</option>
                            </select>
                        </div>

                        <div className="ml-auto text-sm text-gray-600">
                            Click on a room to toggle status (Dirty ↔ Clean)
                        </div>
                    </div>
                </div>

                {/* Room Grid */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Room Status Grid {filterFloor !== 'all' && `- Floor ${filterFloor}`}
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {filteredRooms.map((room) => (
                            <RoomCard
                                key={room.id}
                                room={room}
                                onStatusChange={handleStatusChange}
                                showActions={room.status !== 'occupied'}
                            />
                        ))}
                    </div>

                    {filteredRooms.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                            No rooms found for selected filters
                        </div>
                    )}
                </div>

                {/* Legend */}
                <div className="bg-white rounded-lg shadow p-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Status Legend:</h4>
                    <div className="flex gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-green-100 border-2 border-green-300 rounded"></div>
                            <span className="text-sm text-gray-700">Clean - Ready for guests</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-amber-100 border-2 border-amber-300 rounded"></div>
                            <span className="text-sm text-gray-700">Dirty - Needs cleaning</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-blue-100 border-2 border-blue-300 rounded"></div>
                            <span className="text-sm text-gray-700">Occupied - Guest checked in</span>
                        </div>
                    </div>
                </div>
            </div>
        </PermissionGate>
    );
}
