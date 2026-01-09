'use client';

export default function StatCard({
  title,
  value,
  icon,
  change,
  changeType = 'positive',
}) {
  return (
    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
          {change && (
            <p
              className={`text-sm mt-2 ${
                changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {changeType === 'positive' ? '↑' : '↓'} {change}
            </p>
          )}
        </div>
        {icon && <div className="text-4xl text-blue-500 opacity-30">{icon}</div>}
      </div>
    </div>
  );
}
