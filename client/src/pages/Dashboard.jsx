import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import BodyMap from '../components/BodyMap';
import MeasurementEditor from '../components/MeasurementEditor';
import MeasurementList from '../components/MeasurementList';
import { MEASUREMENT_REGISTRY } from '../config/measurements';
import api from '../utils/api';
import { fromCanonicalCm, formatDisplayValue } from '../utils/conversions';
import { RefreshCw, Download, Settings, Layers, Ruler } from 'lucide-react';

export default function Dashboard() {
  const { user, loginWithGoogle } = useAuth();
  const [view, setView] = useState('front');
  const [selectedId, setSelectedId] = useState('waist_circumference');
  const [measurements, setMeasurements] = useState({});
  const [loading, setLoading] = useState(true);
  const [preferredUnit, setPreferredUnit] = useState(user?.preferredUnit || 'cm');
  const [activeTab, setActiveTab] = useState('map'); // 'map' | 'list'
  const [notification, setNotification] = useState(null);

  // Sync preferred unit if user state updates
  useEffect(() => {
    if (user?.preferredUnit) {
      setPreferredUnit(user.preferredUnit);
    }
  }, [user]);

  // Fetch measurements
  const fetchMeasurements = async () => {
    try {
      setLoading(true);
      const res = await api.get('/api/measurements');
      if (res.data.success) {
        // Map by measurementType or customLabel
        const map = {};
        res.data.data.forEach((m) => {
          map[m.measurementType] = m;
        });
        setMeasurements(map);
      }
    } catch (err) {
      console.error('Error fetching measurements:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchMeasurements();
    }
  }, [user]);

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  // Save measurement
  const handleSaveMeasurement = async (data) => {
    const res = await api.post('/api/measurements', data);
    if (res.data.success) {
      setMeasurements((prev) => ({
        ...prev,
        [res.data.data.measurementType]: res.data.data
      }));
      showNotification('Measurement saved to your vault');
    }
  };

  // Delete measurement
  const handleDeleteMeasurement = async (id) => {
    if (!window.confirm('Are you sure you want to delete this saved measurement?')) {
      return;
    }
    const res = await api.delete(`/api/measurements/${id}`);
    if (res.data.success) {
      setMeasurements((prev) => {
        const next = { ...prev };
        delete next[selectedId];
        return next;
      });
      showNotification('Measurement deleted');
    }
  };

  if (!user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-stone-200 rounded-lg p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mx-auto text-stone-700">
            <Ruler className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-stone-900">Sign in to Access Your Vault</h2>
          <p className="text-xs text-stone-600 leading-relaxed">
            Your body measurements are securely isolated to your authenticated account. Please log in with Google to continue.
          </p>
          <button
            onClick={loginWithGoogle}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-stone-900 text-white text-sm font-medium rounded hover:bg-stone-800 transition"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  const savedCount = Object.keys(measurements).length;
  const totalCount = MEASUREMENT_REGISTRY.length;
  const completionPercent = Math.round((savedCount / totalCount) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900 text-white text-xs px-4 py-3 rounded shadow-lg flex items-center gap-2">
          <span>{notification.msg}</span>
        </div>
      )}

      {/* Top Header & Stats Summary */}
      <div className="bg-white border border-stone-200 rounded-lg p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-stone-900">Measurement Vault</h1>
            <p className="text-xs text-stone-500 mt-0.5">
              Select any anatomical zone on the diagram or table to update and retrieve sizes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Preferred Unit Badge */}
            <div className="flex items-center gap-1.5 bg-stone-100 px-3 py-1.5 rounded border border-stone-200 text-xs text-stone-700">
              <span className="font-semibold text-stone-900 uppercase">{preferredUnit}</span>
              <span className="text-stone-400">display unit</span>
            </div>

            {/* Quick Export Button */}
            <a
              href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/measurements/export?format=csv`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 hover:text-stone-900 bg-white border border-stone-200 hover:bg-stone-50 px-3 py-1.5 rounded transition"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </a>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 pt-4 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
          <div className="sm:col-span-3">
            <div className="flex justify-between text-xs text-stone-600 mb-1.5">
              <span>Standard Sizing Completion</span>
              <span className="font-semibold text-stone-900">
                {savedCount} of {totalCount} saved ({completionPercent}%)
              </span>
            </div>
            <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
          </div>
          <div className="text-xs text-stone-500 text-left sm:text-right">
            <span>Canonical units: <strong>Centimetres</strong></span>
          </div>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Body Map & View Switcher */}
        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-lg p-6 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-4 pb-3 border-b border-stone-100">
            <span className="text-xs font-semibold text-stone-700 uppercase tracking-wider">
              2D Human Diagram
            </span>
            <div className="flex items-center bg-stone-100 rounded p-0.5 text-xs font-medium">
              <button
                onClick={() => setView('front')}
                className={`px-3 py-1 rounded transition ${
                  view === 'front' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Front View
              </button>
              <button
                onClick={() => setView('back')}
                className={`px-3 py-1 rounded transition ${
                  view === 'back' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Back View
              </button>
            </div>
          </div>

          <BodyMap
            view={view}
            selectedId={selectedId}
            savedMeasurements={measurements}
            onSelectRegion={(id) => setSelectedId(id)}
          />
        </div>

        {/* Center / Right Column: Editor & Searchable List */}
        <div className="lg:col-span-7 space-y-6">
          {/* Active Measurement Editing Panel */}
          <MeasurementEditor
            selectedId={selectedId}
            savedData={measurements[selectedId]}
            preferredUnit={preferredUnit}
            onSave={handleSaveMeasurement}
            onDelete={handleDeleteMeasurement}
            onClose={() => setSelectedId(null)}
          />

          {/* Searchable Complete Measurement List */}
          <MeasurementList
            savedMeasurements={measurements}
            selectedId={selectedId}
            currentUnit={preferredUnit}
            onSelect={(id) => setSelectedId(id)}
          />
        </div>
      </div>
    </div>
  );
}
