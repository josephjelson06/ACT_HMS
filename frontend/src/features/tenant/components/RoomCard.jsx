'use client';

export default function RoomCard({ room, onStatusChange, showActions = true }) {
    const statusColors = {
        clean: 'bg-green-100 text-green-800 border-green-300',
        dirty: 'bg-amber-100 text-amber-800 border-amber-300',
        occupied: 'bg-blue-100 text-blue-800 border-blue-300',
    };

    const statusIcons = {
        clean: '✓',
        dirty: '⚠',
        occupied: '👤',
    };

    const typeLabels = {
        standard: 'Standard',
        deluxe: 'Deluxe',
        suite: 'Suite',
    };

    const handleStatusClick = () => {
        if (!showActions) return;

        // Cycle through statuses: dirty -> clean -> dirty
        const nextStatus = room.status === 'dirty' ? 'clean' : 'dirty';
        onStatusChange?.(room.id, nextStatus);
    };

    return (
        <div
            className={`border-2 rounded-lg p-4 transition ${statusColors[room.status]} ${showActions && room.status !== 'occupied' ? 'cursor-pointer hover:shadow-md' : ''
                }`}
            onClick={room.status !== 'occupied' ? handleStatusClick : undefined}
        >
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl font-bold">{room.number}</h3>
                <span className="text-2xl">{statusIcons[room.status]}</span>
            </div>

            <p className="text-sm font-medium mb-1">{typeLabels[room.type]}</p>
            <p className="text-xs uppercase font-semibold tracking-wide">
                {room.status}
            </p>

            {room.guest && (
                <p className="text-xs mt-2 font-medium opacity-90">
                    Guest: {room.guest.name}
                </p>
            )}

            {room.price && !room.guest && (
                <p className="text-xs mt-2 opacity-75">${room.price}/night</p>
            )}
        </div>
    );
}
