'use client';

export default function Chart({ title, data, type = 'line' }) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
          <p className="text-gray-500">Chart Placeholder</p>
        </div>
      </div>
    );
  }

  // Get max value for scaling
  const valueKey = type === 'revenue' ? 'revenue' : 'signups';
  const maxValue = Math.max(...data.map((d) => d[valueKey]));
  const labelKey = type === 'revenue' ? 'month' : 'week';

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="h-64 flex items-end justify-between gap-2">
        {data.map((item, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full flex-col flex items-center">
              <div
                className={`w-full ${
                  type === 'revenue'
                    ? 'bg-blue-500 hover:bg-blue-600'
                    : 'bg-green-500 hover:bg-green-600'
                } rounded-t transition`}
                style={{
                  height: `${(item[valueKey] / maxValue) * 200}px`,
                }}
                title={`${item[valueKey]}`}
              />
            </div>
            <p className="text-xs text-gray-600 text-center">
              {item[labelKey]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
