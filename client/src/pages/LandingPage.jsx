import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BodyMap from '../components/BodyMap';
import { MEASUREMENT_REGISTRY } from '../config/measurements';
import { Check, ArrowRight, ShieldCheck, RefreshCw, Smartphone } from 'lucide-react';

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
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="py-16 md:py-24 border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-stone-100 border border-stone-200 text-xs font-medium text-stone-700">
                <span>Personal Sizing & Fitting Vault</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900 leading-tight">
                Accurate body measurements stored for effortless online shopping.
              </h1>
              <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl">
                Never second-guess clothing sizing charts again. Body Measurement Vault lets you store, organize, and retrieve your precise clothing and fitness measurements using an interactive 2D body diagram.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {user ? (
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition shadow-xs"
                  >
                    Open Personal Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    onClick={loginWithGoogle}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition shadow-xs"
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
                    Get Started with Google
                  </button>
                )}
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded border border-stone-300 text-stone-700 text-sm font-medium hover:bg-stone-50 transition"
                >
                  How it works
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-stone-200 text-xs text-stone-600">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Exact unit conversion (cm, in, ft)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Isolated multi-user privacy</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Export to CSV and JSON</span>
                </div>
              </div>
            </div>

            {/* Interactive Preview Map */}
            <div className="lg:col-span-5 bg-stone-50 border border-stone-200 rounded-lg p-6 flex flex-col items-center">
              <div className="flex items-center justify-between w-full mb-4">
                <span className="text-xs font-semibold text-stone-700 uppercase tracking-wider">
                  Interactive Diagram Preview
                </span>
                <div className="flex items-center bg-stone-200/80 rounded p-0.5 text-xs">
                  <button
                    onClick={() => setView('front')}
                    className={`px-2.5 py-1 rounded transition ${
                      view === 'front' ? 'bg-white text-stone-900 font-medium shadow-xs' : 'text-stone-600'
                    }`}
                  >
                    Front
                  </button>
                  <button
                    onClick={() => setView('back')}
                    className={`px-2.5 py-1 rounded transition ${
                      view === 'back' ? 'bg-white text-stone-900 font-medium shadow-xs' : 'text-stone-600'
                    }`}
                  >
                    Back
                  </button>
                </div>
              </div>

              <BodyMap
                view={view}
                selectedId={previewRegion}
                savedMeasurements={sampleMeasurements}
                onSelectRegion={(id) => setPreviewRegion(id)}
              />

              <div className="w-full mt-4 p-3 bg-white border border-stone-200 rounded text-xs text-stone-600">
                <div className="font-semibold text-stone-900">Selected: {previewRegion.replace('_', ' ')}</div>
                <p className="mt-1">
                  Click any region above to see real-time interaction. In your vault, every region stores your verified measurements permanently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl font-bold text-stone-900">Designed for Practical Sizing Retrieval</h2>
            <p className="text-sm text-stone-600 mt-2">
              A clean workflow designed to eliminate sizing guesswork during apparel checkout.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 border border-stone-200 rounded-md">
              <div className="w-10 h-10 rounded bg-stone-100 border border-stone-200 flex items-center justify-center font-semibold text-sm mb-4">
                1
              </div>
              <h3 className="text-base font-semibold text-stone-900 mb-2">Measure Once with Step-by-Step Guidance</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Clear anatomical measuring instructions prevent common errors like confusing chest circumference with torso length.
              </p>
            </div>

            <div className="bg-white p-6 border border-stone-200 rounded-md">
              <div className="w-10 h-10 rounded bg-stone-100 border border-stone-200 flex items-center justify-center font-semibold text-sm mb-4">
                2
              </div>
              <h3 className="text-base font-semibold text-stone-900 mb-2">Exact Bidirectional Unit Conversion</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Canonical centimetre database storage ensures that converting between inches, centimetres, and feet introduces zero rounding degradation.
              </p>
            </div>

            <div className="bg-white p-6 border border-stone-200 rounded-md">
              <div className="w-10 h-10 rounded bg-stone-100 border border-stone-200 flex items-center justify-center font-semibold text-sm mb-4">
                3
              </div>
              <h3 className="text-base font-semibold text-stone-900 mb-2">Private, Isolated Data Storage</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Backed by MongoDB with strict server-side session authorization. Export your measurements anytime or delete your account with one click.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
