import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Download, Trash2, ShieldAlert, Check } from 'lucide-react';

export default function SettingsPage() {
  const { user, updatePreferredUnitLocally, logout } = useAuth();
  const [preferredUnit, setPreferredUnit] = useState(user?.preferredUnit || 'cm');
  const [savingUnit, setSavingUnit] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const handleUpdateUnit = async (newUnit) => {
    try {
      setSavingUnit(true);
      setError('');
      setMsg('');
      const res = await api.patch('/api/user/preferences', { preferredUnit: newUnit });
      if (res.data.success) {
        setPreferredUnit(newUnit);
        updatePreferredUnitLocally(newUnit);
        setMsg(`Default measurement display unit updated to ${newUnit.toUpperCase()}`);
      }
    } catch (err) {
      setError('Failed to update preferred unit.');
    } finally {
      setSavingUnit(false);
    }
  };

  const handleDeleteAllMeasurements = async () => {
    if (!window.confirm('Are you sure you want to delete ALL saved measurements? This cannot be undone.')) {
      return;
    }
    try {
      const res = await api.delete('/api/user/measurements');
      if (res.data.success) {
        setMsg('All measurements have been removed from your vault.');
      }
    } catch (err) {
      setError('Failed to delete measurements.');
    }
  };

  const handleDeleteAccount = async () => {
    const confirmation = window.prompt(
      'Type "DELETE" to permanently delete your account and all associated personal measurements:'
    );
    if (confirmation !== 'DELETE') {
      return;
    }

    try {
      await api.delete('/api/user/account');
      window.location.href = '/';
    } catch (err) {
      setError('Failed to delete account.');
    }
  };

  const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">Profile & Settings</h1>
        <p className="text-xs text-stone-500 mt-1">
          Manage your account preferences, preferred units, data exports, and privacy controls.
        </p>
      </div>

      {msg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-4 py-3 rounded">
          {msg}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 text-xs px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Account Identity */}
      <div className="bg-white border border-stone-200 rounded-lg p-6 space-y-4">
        <h2 className="text-sm font-semibold text-stone-900 border-b border-stone-100 pb-3">
          Google Account Identity
        </h2>
        <div className="flex items-center gap-4">
          {user?.profilePicture ? (
            <img
              src={user.profilePicture}
              alt={user.name}
              className="w-12 h-12 rounded-full border border-stone-200"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center font-bold text-stone-700">
              {user?.name?.charAt(0) || 'U'}
            </div>
          )}
          <div>
            <div className="text-sm font-semibold text-stone-900">{user?.name}</div>
            <div className="text-xs text-stone-500">{user?.email}</div>
          </div>
        </div>
      </div>

      {/* Unit Preferences */}
      <div className="bg-white border border-stone-200 rounded-lg p-6 space-y-4">
        <h2 className="text-sm font-semibold text-stone-900 border-b border-stone-100 pb-3">
          Preferred Display Unit
        </h2>
        <p className="text-xs text-stone-600">
          Measurements are canonically preserved in centimetres in MongoDB. Changing your display unit converts values in real-time without precision loss.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {[
            { id: 'cm', label: 'Centimetres (cm)' },
            { id: 'in', label: 'Inches (in)' },
            { id: 'ft', label: 'Feet (ft)' },
            { id: 'm', label: 'Metres (m)' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleUpdateUnit(item.id)}
              disabled={savingUnit}
              className={`p-3 text-left border rounded transition text-xs ${
                preferredUnit === item.id
                  ? 'border-stone-900 bg-stone-50 font-semibold text-stone-900'
                  : 'border-stone-200 text-stone-600 hover:border-stone-300'
              }`}
            >
              <div className="uppercase font-bold">{item.id}</div>
              <div className="text-[11px] text-stone-500 mt-0.5">{item.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Data Export */}
      <div className="bg-white border border-stone-200 rounded-lg p-6 space-y-4">
        <h2 className="text-sm font-semibold text-stone-900 border-b border-stone-100 pb-3">
          Export Personal Measurements
        </h2>
        <p className="text-xs text-stone-600">
          Download a complete portable copy of your measurements at any time.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={`${backendUrl}/api/measurements/export?format=csv`}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white border border-stone-300 hover:bg-stone-50 rounded text-stone-700 transition"
          >
            <Download className="w-3.5 h-3.5" />
            Download CSV Format
          </a>
          <a
            href={`${backendUrl}/api/measurements/export?format=json`}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white border border-stone-300 hover:bg-stone-50 rounded text-stone-700 transition"
          >
            <Download className="w-3.5 h-3.5" />
            Download JSON Format
          </a>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white border border-red-200 rounded-lg p-6 space-y-4">
        <h2 className="text-sm font-semibold text-red-700 border-b border-red-100 pb-3 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-red-600" />
          Danger Zone
        </h2>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
          <div>
            <div className="text-xs font-semibold text-stone-900">Clear All Measurements</div>
            <div className="text-[11px] text-stone-500">Deletes all saved measurement entries while retaining your account profile.</div>
          </div>
          <button
            onClick={handleDeleteAllMeasurements}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-600 border border-red-300 hover:bg-red-50 rounded transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Measurements
          </button>
        </div>

        <div className="border-t border-stone-100 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-stone-900">Delete Account Permanently</div>
            <div className="text-[11px] text-stone-500">Permanently removes your account, Google association, and all measurements.</div>
          </div>
          <button
            onClick={handleDeleteAccount}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded transition"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
