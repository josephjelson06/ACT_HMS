'use client';

import { useState } from 'react';

export default function PlanCard({
  plan,
  onSave,
  saving = false,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [price, setPrice] = useState(plan.price);
  const [maxRooms, setMaxRooms] = useState(plan.max_rooms);
  const [maxStaff, setMaxStaff] = useState(plan.max_staff);

  const handleSave = () => {
    onSave(plan.plan_id, {
      price: parseFloat(price),
      max_rooms: parseInt(maxRooms),
      max_staff: parseInt(maxStaff),
    });
    setIsEditing(false);
  };

  const handleReset = () => {
    setPrice(plan.price);
    setMaxRooms(plan.max_rooms);
    setMaxStaff(plan.max_staff);
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
      <div className={`px-6 py-4 ${
        plan.name === 'Gold'
          ? 'bg-gradient-to-r from-yellow-400 to-yellow-500'
          : plan.name === 'Silver'
            ? 'bg-gradient-to-r from-gray-300 to-gray-400'
            : 'bg-gradient-to-r from-orange-400 to-orange-500'
      } text-white`}>
        <h3 className="text-2xl font-bold">{plan.name}</h3>
      </div>

      <div className="p-6 space-y-6">
        {/* Price */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Monthly Price (USD)
          </label>
          {isEditing ? (
            <input
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <p className="text-3xl font-bold text-gray-900">${price}</p>
          )}
        </div>

        {/* Max Rooms */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Max Rooms: {maxRooms}
          </label>
          {isEditing ? (
            <input
              type="range"
              min="10"
              max="1000"
              step="10"
              value={maxRooms}
              onChange={(e) => setMaxRooms(e.target.value)}
              className="w-full"
            />
          ) : (
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full"
                style={{ width: `${(maxRooms / 1000) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* Max Staff */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Max Staff: {maxStaff}
          </label>
          {isEditing ? (
            <input
              type="range"
              min="5"
              max="200"
              step="5"
              value={maxStaff}
              onChange={(e) => setMaxStaff(e.target.value)}
              className="w-full"
            />
          ) : (
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${(maxStaff / 200) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* Features */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Features
          </label>
          <ul className="space-y-2">
            {plan.features &&
              plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-700">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
          </ul>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-medium"
            >
              Edit Plan
            </button>
          ) : (
            <>
              <button
                onClick={handleReset}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-medium disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
