import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BodyMap from '../components/BodyMap';
import { Check, ArrowRight, ShieldCheck, Sparkles, Ruler, Compass, Lock } from 'lucide-react';

export default function LandingPage() {
  const { user, loginWithGoogle } = useAuth();
  const [previewRegion, setPreviewRegion] = useState('chest_circumference');
  const [view, setView] = useState('front');

  const sampleMeasurements = {
    chest_circumference: { valueInCm: 101.6 },
    waist_circumference: { valueInCm: 81.28 },
    shoulder_width: { valueInCm: 45.72 }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 border-b border-slate-200/80 bg-white">
        {/* Subtle decorative background gradient circles */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-32 left-1/4 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-10 w-80 h-80 bg-emerald-50/40 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200/80 text-xs font-semibold text-slate-700 tracking-wide shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Next-Gen Personal Sizing Vault</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                Fit confidence, <span className="text-blue-600">every single order</span>.
              </h1>
              
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Stop guessing sizes on confusing brand charts. Save your verified body dimensions directly on an interactive 2D anatomical map and retrieve exact conversions instantly.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                {user ? (
                  <Link
                    to="/dashboard"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:scale-[0.99] transition shadow-md shadow-slate-900/10"
                  >
                    Go to Your Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    onClick={loginWithGoogle}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:scale-[0.99] transition shadow-md shadow-slate-900/10"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    Continue with Google
                  </button>
                )}
                <a
                  href="#how-it-works"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
                >
                  Explore How it Works
                </a>
              </div>

              {/* Badges / Guarantees */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-6 border-t border-slate-100 text-xs font-medium text-slate-600">
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </span>
                  <span>Exact Unit Math (cm, in, ft)</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <Lock className="w-3 h-3 stroke-[2.5]" />
                  </span>
                  <span>Isolated Personal Vault</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </span>
                  <span>One-Click CSV / JSON Export</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Preview Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[420px] bg-slate-50/80 border border-slate-200/90 rounded-2xl p-6 shadow-sm shadow-slate-200/50 backdrop-blur-sm">
                
                {/* Header Switcher */}
                <div className="flex items-center justify-between w-full mb-4 pb-3 border-b border-slate-200/60">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Interactive Live Preview
                    </span>
                  </div>
                  
                  <div className="flex items-center bg-slate-200/80 rounded-lg p-1 text-xs font-semibold">
                    <button
                      onClick={() => setView('front')}
                      className={`px-3 py-1 rounded-md transition ${
                        view === 'front' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Front
                    </button>
                    <button
                      onClick={() => setView('back')}
                      className={`px-3 py-1 rounded-md transition ${
                        view === 'back' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Back
                    </button>
                  </div>
                </div>

                {/* SVG diagram */}
                <BodyMap
                  view={view}
                  selectedId={previewRegion}
                  savedMeasurements={sampleMeasurements}
                  onSelectRegion={(id) => setPreviewRegion(id)}
                />

                {/* Region Callout card */}
                <div className="w-full mt-4 p-3.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-600 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 capitalize text-sm">
                      {previewRegion.replace('_', ' ')}
                    </span>
                    <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                      Active Target
                    </span>
                  </div>
                  <p className="mt-1.5 text-slate-500 leading-normal">
                    Click any zone on the figure to test. In your authenticated vault, clicking immediately loads saved metrics with unit conversions.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Feature Walkthrough */}
      <section id="how-it-works" className="py-20 md:py-28 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Built for Real-World Apparel Shopping</h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Everything you need to record and access your body dimensions without clutter or confusion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-7 border border-slate-200/90 rounded-2xl shadow-xs hover:border-slate-300 transition group">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold mb-5 group-hover:scale-105 transition">
                <Compass className="w-6 h-6 stroke-[1.75]" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Step-by-Step Anatomical Guidance</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Clear measuring instructions guide you on tape positioning to prevent measuring the wrong zone (e.g. chest vs. torso).
              </p>
            </div>

            <div className="bg-white p-7 border border-slate-200/90 rounded-2xl shadow-xs hover:border-slate-300 transition group">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 font-bold mb-5 group-hover:scale-105 transition">
                <Ruler className="w-6 h-6 stroke-[1.75]" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Zero Precision Loss Math</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Canonical centimetre database storage ensures that converting back and forth between inches, centimetres, and feet produces no rounding drift.
              </p>
            </div>

            <div className="bg-white p-7 border border-slate-200/90 rounded-2xl shadow-xs hover:border-slate-300 transition group">
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 font-bold mb-5 group-hover:scale-105 transition">
                <ShieldCheck className="w-6 h-6 stroke-[1.75]" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Private & Fully Exportable</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Your data is strictly isolated to your verified Google session in MongoDB. Download in standard CSV or JSON anytime, or delete permanently.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
