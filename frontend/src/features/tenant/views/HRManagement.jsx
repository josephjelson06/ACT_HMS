'use client';

import { useState, useEffect } from 'react';
import { mockTenantApi } from '../services/mockTenantApi';
import StaffRow from '../components/StaffRow';
import PermissionGate from '../components/PermissionGate';

export default function HRManagement() {
    const [staff, setStaff] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [staffData, attendanceData] = await Promise.all([
                mockTenantApi.getEmployees(),
                mockTenantApi.getAttendance(),
            ]);
            setStaff(staffData);
            setAttendance(attendanceData);
        } catch (error) {
            console.error('Error loading HR data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleClockIn = async (staffId) => {
        try {
            await mockTenantApi.clockIn(staffId);
            await loadData();
            alert('Staff clocked in successfully!');
        } catch (error) {
            console.error('Error clocking in:', error);
            alert('Failed to clock in staff');
        }
    };

    const roleStats = {
        manager: staff.filter((s) => s.role === 'manager').length,
        front_desk: staff.filter((s) => s.role === 'front_desk').length,
        housekeeping: staff.filter((s) => s.role === 'housekeeping').length,
    };

    const todayDate = new Date().toISOString().split('T')[0];
    const todayAttendance = attendance.filter((a) => a.date === todayDate);
    const presentToday = todayAttendance.length;

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-gray-500">Loading HR management...</div>
            </div>
        );
    }

    return (
        <PermissionGate permission="hr">
            <div className="space-y-6">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">HR & Staff Management</h2>
                    <p className="text-gray-600 mt-1">Manage employees and attendance</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-indigo-500">
                        <p className="text-gray-600 text-sm font-medium">Total Staff</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{staff.length}</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
                        <p className="text-gray-600 text-sm font-medium">Managers</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{roleStats.manager}</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
                        <p className="text-gray-600 text-sm font-medium">Front Desk</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{roleStats.front_desk}</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
                        <p className="text-gray-600 text-sm font-medium">Present Today</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{presentToday}</p>
                    </div>
                </div>

                {/* Staff List */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="px-6 py-4 border-b">
                        <h3 className="text-lg font-semibold text-gray-900">Employee Directory</h3>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Employee</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Role</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Contact</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Today's Status</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {staff.map((employee) => (
                                    <StaffRow
                                        key={employee.id}
                                        staff={employee}
                                        attendance={attendance}
                                        onClockIn={handleClockIn}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Attendance */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Attendance Log</h3>

                    {todayAttendance.length > 0 ? (
                        <div className="space-y-2">
                            {todayAttendance.map((record) => (
                                <div key={record.id} className="flex items-center justify-between p-3 bg-gray-50 rounded border">
                                    <div>
                                        <p className="font-medium text-gray-900">{record.staffName}</p>
                                        <p className="text-sm text-gray-600">
                                            Clock In: {record.clockIn}
                                            {record.clockOut && ` • Clock Out: ${record.clockOut}`}
                                        </p>
                                    </div>
                                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                                        {record.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-500">
                            No attendance records for today
                        </div>
                    )}
                </div>
            </div>
        </PermissionGate>
    );
}
