'use client';

export default function StaffRow({ staff, attendance, onClockIn }) {
    const roleLabels = {
        manager: 'Manager',
        front_desk: 'Front Desk',
        housekeeping: 'Housekeeping',
    };

    const roleBadgeColors = {
        manager: 'bg-purple-100 text-purple-800',
        front_desk: 'bg-blue-100 text-blue-800',
        housekeeping: 'bg-green-100 text-green-800',
    };

    const todayAttendance = attendance?.find(
        (a) => a.staffId === staff.id && a.date === new Date().toISOString().split('T')[0]
    );

    return (
        <tr className="hover:bg-gray-50 transition">
            <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                        <span className="text-lg font-semibold text-indigo-700">
                            {staff.name.charAt(0)}
                        </span>
                    </div>
                    <div>
                        <p className="font-medium text-gray-900">{staff.name}</p>
                        <p className="text-sm text-gray-500">{staff.email}</p>
                    </div>
                </div>
            </td>

            <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${roleBadgeColors[staff.role]}`}>
                    {roleLabels[staff.role]}
                </span>
            </td>

            <td className="px-6 py-4 text-gray-700">{staff.phone}</td>

            <td className="px-6 py-4">
                {todayAttendance ? (
                    <div className="text-sm">
                        <p className="text-green-600 font-medium">✓ Present</p>
                        <p className="text-gray-500 text-xs">
                            In: {todayAttendance.clockIn} {todayAttendance.clockOut && `| Out: ${todayAttendance.clockOut}`}
                        </p>
                    </div>
                ) : (
                    <span className="text-gray-400 text-sm">Not clocked in</span>
                )}
            </td>

            <td className="px-6 py-4">
                {!todayAttendance && (
                    <button
                        onClick={() => onClockIn?.(staff.id)}
                        className="px-3 py-1 text-xs bg-indigo-500 text-white rounded hover:bg-indigo-600 transition"
                    >
                        Clock In
                    </button>
                )}
            </td>
        </tr>
    );
}
