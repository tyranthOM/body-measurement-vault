import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import BodyMap from '../components/BodyMap';
import MeasurementEditor from '../components/MeasurementEditor';
import MeasurementList from '../components/MeasurementList';
import { MEASUREMENT_REGISTRY } from '../config/measurements';
import api from '../utils/api';
import { fromCanonicalCm, formatDisplayValue } from '../utils/conversions';
import { Download, Ruler, Sparkles, CheckCircle, HelpCircle } from 'lucide-react';

export default function Dashboard() {
  const { user, loginWithGoogle } = useAuth();
  const [view, setView] = useState('front');
  const [selectedId, setSelectedId] = useState('waist_circumference');
  const [measurements, setMeasurements] = useState({});
  const [loading, setLoading] = useState(true);
  const [preferredUnit, setPreferredUnit] = useState(user?.preferredUnit || 'cm');
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (user?.preferredUnit) {
      setPreferredUnit(user.preferredUnit);
    }
  }, [user]);

  const fetchMeasurements = async () => {
    try {
      setLoading(true);
      const res = await api.get('/api/measurements');
      if (res.data.success) {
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
      showNotification('Measurement removed');
    }
  };

  if (!user) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 bg-slate-50/50">
        <div className="max-w-md w-full bg-white border border-slate-200/90 rounded-2xl p-8 text-center space-y-5 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto text-blue-600 shadow-2xs">
            <Ruler className="w-7 h-7 stroke-[2]" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-slate-900">Sign in to Access Your Vault</h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Your body measurements are privately protected and encrypted to your account.
            </p>
          </div>
          <button
            onClick={loginWithGoogle}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800 transition shadow-xs"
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 border border-slate-700 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{notification.msg}</span>
        </div>
      )}

      {/* Header Banner & Sizing Progress Card */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-7 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Personal Sizing Vault</h1>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold tracking-wide uppercase">
                Active
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Select any anatomical zone on the diagram or table below to store and retrieve your clothing sizes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Preferred Unit Badge */}
            <div className="flex items-center gap-2 bg-slate-100/80 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700">
              <span className="text-slate-400 uppercase text-[10px]">Display:</span>
              <span className="font-bold text-slate-900 uppercase">{preferredUnit}</span>
            </div>

            {/* Quick Export Button */}
            <a
              href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/measurements/export?format=csv`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 active:scale-[0.98] px-3.5 py-2 rounded-xl transition shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Export CSV</span>
            </a>
          </div>
        </div>

        {/* Progress Bar & Status */}
        <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
          <div className="sm:col-span-3 space-y-2">
            <div className="flex justify-between text-xs text-slate-600">
              <span className="font-semibold text-slate-800">Sizing Profile Completion</span>
              <span className="font-bold text-slate-900">
                {savedCount} of {totalCount} saved ({completionPercent}%)
              </span>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
          </div>
          <div className="text-xs text-slate-500 text-left sm:text-right font-medium">
            <span>Canonical base: <strong className="text-slate-800">Centimetres</strong></span>
          </div>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Body Map & View Switcher */}
        <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col items-center shadow-xs">
          <div className="w-full flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Ruler className="w-3.5 h-3.5 text-blue-600" />
              <span>2D Human Diagram</span>
            </span>
            
            <div className="flex items-center bg-slate-100 rounded-lg p-1 text-xs font-semibold">
              <button
                onClick={() => setView('front')}
                className={`px-3 py-1 rounded-md transition ${
                  view === 'front' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Front View
              </button>
              <button
                onClick={() => setView('back')}
                className={`px-3 py-1 rounded-md transition ${
                  view === 'back' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'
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

        {/* Right Column: Editor & Searchable Measurement List */}
        <div className="lg:col-span-7 space-y-6">
          <MeasurementEditor
            selectedId={selectedId}
            savedData={measurements[selectedId]}
            preferredUnit={preferredUnit}
            onSave={handleSaveMeasurement}
            onDelete={handleDeleteMeasurement}
            onClose={() => setSelectedId(null)}
          />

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
