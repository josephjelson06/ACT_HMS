'use client';

import { useState, useEffect } from 'react';
import { mockTenantApi } from '../services/mockTenantApi';
import PermissionGate from '../components/PermissionGate';

export default function HotelConfiguration() {
    const [rooms, setRooms] = useState([]);
    const [rates, setRates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddRoom, setShowAddRoom] = useState(false);
    const [editingRate, setEditingRate] = useState(null);
    const [occupancyFilter, setOccupancyFilter] = useState('all');

    const [newRoom, setNewRoom] = useState({
        number: '',
        type: 'standard',
        floor: 1,
        price: 100,
        assignGuest: false,
        guestName: '',
        checkInDate: '',
        checkOutDate: '',
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [roomsData, ratesData] = await Promise.all([
                mockTenantApi.getRooms(),
                mockTenantApi.getRates(),
            ]);
            setRooms(roomsData);
            setRates(ratesData);
        } catch (error) {
            console.error('Error loading configuration:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddRoom = async (e) => {
        e.preventDefault();
        try {
            const roomData = {
                number: newRoom.number,
                type: newRoom.type,
                floor: newRoom.floor,
                price: newRoom.price,
            };

            // Add guest data if assigning
            if (newRoom.assignGuest && newRoom.guestName) {
                roomData.guest = {
                    name: newRoom.guestName,
                    checkInDate: newRoom.checkInDate,
                    checkOutDate: newRoom.checkOutDate,
                };
            }

            await mockTenantApi.addRoom(roomData);
            await loadData();
            setShowAddRoom(false);
            setNewRoom({
                number: '',
                type: 'standard',
                floor: 1,
                price: 100,
                assignGuest: false,
                guestName: '',
                checkInDate: '',
                checkOutDate: '',
            });
            alert('Room added successfully!');
        } catch (error) {
            console.error('Error adding room:', error);
            alert('Failed to add room');
        }
    };

    const handleUpdateRate = async (rateId, updates) => {
        try {
            await mockTenantApi.updateRate(rateId, updates);
            await loadData();
            setEditingRate(null);
            alert('Rate updated successfully!');
        } catch (error) {
            console.error('Error updating rate:', error);
            alert('Failed to update rate');
        }
    };

    const handleCheckout = async (roomId) => {
        if (!confirm('Are you sure you want to checkout this guest?')) return;

        try {
            setLoading(true);
            await mockTenantApi.removeGuestFromRoom(roomId);
            await loadData(); // This will refresh the room list
            alert('Guest checked out successfully! Room marked as dirty.');
        } catch (error) {
            console.error('Error checking out:', error);
            alert('Failed to checkout guest');
        } finally {
            setLoading(false);
        }
    };

    const roomsByType = {
        standard: rooms.filter((r) => r.type === 'standard').length,
        deluxe: rooms.filter((r) => r.type === 'deluxe').length,
        suite: rooms.filter((r) => r.type === 'suite').length,
    };

    // Filter rooms based on occupancy
    const filteredRooms = rooms.filter((room) => {
        if (occupancyFilter === 'all') return true;
        if (occupancyFilter === 'available') return room.status === 'clean';
        if (occupancyFilter === 'occupied') return room.status === 'occupied';
        if (occupancyFilter === 'dirty') return room.status === 'dirty';
        return true;
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-gray-500">Loading configuration...</div>
            </div>
        );
    }

    return (
        <PermissionGate permission="config">
            <div className="space-y-6">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Hotel Configuration</h2>
                    <p className="text-gray-600 mt-1">Manage room inventory and pricing</p>
                </div>

                {/* Room Type Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
                        <p className="text-gray-600 text-sm font-medium">Standard Rooms</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{roomsByType.standard}</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
                        <p className="text-gray-600 text-sm font-medium">Deluxe Rooms</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{roomsByType.deluxe}</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-amber-500">
                        <p className="text-gray-600 text-sm font-medium">Suites</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{roomsByType.suite}</p>
                    </div>
                </div>

                {/* Pricing Rates */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Pricing Configuration</h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {rates.map((rate) => (
                            <div key={rate.id} className="border rounded-lg p-4">
                                <h4 className="font-semibold text-gray-900 capitalize mb-3">{rate.roomType}</h4>

                                {editingRate === rate.id ? (
                                    <div className="space-y-2">
                                        <div>
                                            <label className="text-xs text-gray-600">Base Price</label>
                                            <input
                                                type="number"
                                                defaultValue={rate.basePrice}
                                                id={`base-${rate.id}`}
                                                className="w-full px-3 py-1 border rounded text-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-600">Weekend Price</label>
                                            <input
                                                type="number"
                                                defaultValue={rate.weekendPrice}
                                                id={`weekend-${rate.id}`}
                                                className="w-full px-3 py-1 border rounded text-sm"
                                            />
                                        </div>
                                        <div className="flex gap-2 mt-3">
                                            <button
                                                onClick={() => {
                                                    const basePrice = parseInt(document.getElementById(`base-${rate.id}`).value);
                                                    const weekendPrice = parseInt(document.getElementById(`weekend-${rate.id}`).value);
                                                    handleUpdateRate(rate.id, { basePrice, weekendPrice });
                                                }}
                                                className="flex-1 px-3 py-1 bg-indigo-500 text-white rounded text-sm hover:bg-indigo-600"
                                            >
                                                Save
                                            </button>
                                            <button
                                                onClick={() => setEditingRate(null)}
                                                className="flex-1 px-3 py-1 border rounded text-sm hover:bg-gray-50"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <div className="space-y-1 mb-3">
                                            <p className="text-sm text-gray-600">
                                                Base: <span className="font-semibold text-gray-900">${rate.basePrice}</span>/night
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                Weekend: <span className="font-semibold text-gray-900">${rate.weekendPrice}</span>/night
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => setEditingRate(rate.id)}
                                            className="w-full px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200"
                                        >
                                            Edit Pricing
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Room Inventory */}
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">Room Inventory</h3>
                        <div className="flex items-center gap-4">
                            {/* Occupancy Filter */}
                            <select
                                value={occupancyFilter}
                                onChange={(e) => setOccupancyFilter(e.target.value)}
                                className="px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="all">All Rooms ({rooms.length})</option>
                                <option value="available">Available ({rooms.filter(r => r.status === 'clean').length})</option>
                                <option value="occupied">Occupied ({rooms.filter(r => r.status === 'occupied').length})</option>
                                <option value="dirty">Dirty ({rooms.filter(r => r.status === 'dirty').length})</option>
                            </select>

                            <button
                                onClick={() => setShowAddRoom(!showAddRoom)}
                                className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
                            >
                                {showAddRoom ? 'Cancel' : '+ Add Room'}
                            </button>
                        </div>
                    </div>

                    {showAddRoom && (
                        <form onSubmit={handleAddRoom} className="mb-6 p-4 bg-gray-50 rounded-lg border">
                            <h4 className="font-semibold text-gray-900 mb-4">Add New Room</h4>

                            {/* Room Details */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Room Number</label>
                                    <input
                                        type="text"
                                        value={newRoom.number}
                                        onChange={(e) => setNewRoom({ ...newRoom, number: e.target.value })}
                                        required
                                        className="w-full px-3 py-2 border rounded-lg"
                                        placeholder="e.g., 305"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                                    <select
                                        value={newRoom.type}
                                        onChange={(e) => setNewRoom({ ...newRoom, type: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg"
                                    >
                                        <option value="standard">Standard</option>
                                        <option value="deluxe">Deluxe</option>
                                        <option value="suite">Suite</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Floor</label>
                                    <input
                                        type="number"
                                        value={newRoom.floor}
                                        onChange={(e) => setNewRoom({ ...newRoom, floor: parseInt(e.target.value) })}
                                        min="1"
                                        className="w-full px-3 py-2 border rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                                    <input
                                        type="number"
                                        value={newRoom.price}
                                        onChange={(e) => setNewRoom({ ...newRoom, price: parseInt(e.target.value) })}
                                        min="0"
                                        className="w-full px-3 py-2 border rounded-lg"
                                    />
                                </div>
                            </div>

                            {/* Guest Assignment */}
                            <div className="border-t pt-4">
                                <label className="flex items-center gap-2 mb-3">
                                    <input
                                        type="checkbox"
                                        checked={newRoom.assignGuest}
                                        onChange={(e) => setNewRoom({ ...newRoom, assignGuest: e.target.checked })}
                                        className="w-4 h-4"
                                    />
                                    <span className="text-sm font-medium text-gray-700">Assign Guest to Room</span>
                                </label>

                                {newRoom.assignGuest && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Guest Name</label>
                                            <input
                                                type="text"
                                                value={newRoom.guestName}
                                                onChange={(e) => setNewRoom({ ...newRoom, guestName: e.target.value })}
                                                required={newRoom.assignGuest}
                                                className="w-full px-3 py-2 border rounded-lg"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Check-In Date</label>
                                            <input
                                                type="date"
                                                value={newRoom.checkInDate}
                                                onChange={(e) => setNewRoom({ ...newRoom, checkInDate: e.target.value })}
                                                required={newRoom.assignGuest}
                                                className="w-full px-3 py-2 border rounded-lg"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Check-Out Date</label>
                                            <input
                                                type="date"
                                                value={newRoom.checkOutDate}
                                                onChange={(e) => setNewRoom({ ...newRoom, checkOutDate: e.target.value })}
                                                required={newRoom.assignGuest}
                                                className="w-full px-3 py-2 border rounded-lg"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button
                                type="submit"
                                className="mt-4 px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                            >
                                {newRoom.assignGuest ? 'Add Room & Assign Guest' : 'Add Room'}
                            </button>
                        </form>
                    )}

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Room #</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Type</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Floor</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Price</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Guest</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {filteredRooms.map((room) => (
                                    <tr key={room.id} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium text-gray-900">{room.number}</td>
                                        <td className="px-4 py-3 text-gray-700 capitalize">{room.type}</td>
                                        <td className="px-4 py-3 text-gray-700">{room.floor}</td>
                                        <td className="px-4 py-3 text-gray-700">${room.price}/night</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${room.status === 'clean' ? 'bg-green-100 text-green-800' :
                                                room.status === 'dirty' ? 'bg-amber-100 text-amber-800' :
                                                    'bg-blue-100 text-blue-800'
                                                }`}>
                                                {room.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            {room.guest ? (
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900">{room.guest.name}</p>
                                                    <p className="text-xs text-gray-500">
                                                        {room.guest.checkInDate} - {room.guest.checkOutDate}
                                                    </p>
                                                </div>
                                            ) : (
                                                <span className="text-sm text-gray-400">—</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            {room.guest && (
                                                <button
                                                    onClick={() => handleCheckout(room.id)}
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
            </div>
        </PermissionGate>
    );
}
