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
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
                <Ruler className="w-3.5 h-3.5 text-slate-600" />
                <span>Personal Sizing & Fitting Vault</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
                Accurate body measurements stored for online clothing shopping.
              </h1>
              
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Never second-guess clothing sizing charts again. Store, organize, and retrieve your precise clothing and fitness measurements using an interactive 2D anatomical diagram.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                {user ? (
                  <Link
                    to="/dashboard"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
                  >
                    Open Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    onClick={loginWithGoogle}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-md bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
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
                    Sign in with Google
                  </button>
                )}
                <a
                  href="#how-it-works"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 rounded-md border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
                >
                  How it works
                </a>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-slate-100 text-xs font-medium text-slate-600">
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </span>
                  <span>Exact unit conversion (cm, in, ft)</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <Lock className="w-2.5 h-2.5 stroke-[2.5]" />
                  </span>
                  <span>Isolated personal vault</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </span>
                  <span>Export to CSV and JSON</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Preview Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[400px] bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-xs">
                
                {/* Header Switcher */}
                <div className="flex items-center justify-between w-full mb-4 pb-3 border-b border-slate-200">
                  <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Interactive Preview
                  </span>
                  
                  <div className="flex items-center bg-slate-200 rounded p-0.5 text-xs font-semibold">
                    <button
                      onClick={() => setView('front')}
                      className={`px-3 py-1 rounded transition ${
                        view === 'front' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Front
                    </button>
                    <button
                      onClick={() => setView('back')}
                      className={`px-3 py-1 rounded transition ${
                        view === 'back' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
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
                <div className="w-full mt-4 p-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900 capitalize text-xs">
                      Selected: {previewRegion.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="mt-1 text-slate-500 leading-normal">
                    Click any zone on the figure. In your personal vault, every saved measurement is stored permanently in MongoDB with live conversions.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Feature Walkthrough */}
      <section id="how-it-works" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Designed for Apparel Sizing Retrieval</h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Eliminate sizing guesswork during online apparel checkout.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-sm mb-4 text-slate-800">
                1
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">Clear Anatomical Instructions</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Step-by-step guidance prevents common measuring mistakes, such as confusing chest circumference with torso length.
              </p>
            </div>

            <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-sm mb-4 text-slate-800">
                2
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">Canonical Centimetre Precision</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Database values are canonically stored in centimetres to prevent precision drift caused by repeated unit conversions.
              </p>
            </div>

            <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-sm mb-4 text-slate-800">
                3
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">Private and Isolated Storage</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Authenticated server-side sessions isolate your records. Export your measurements anytime as CSV or JSON, or delete your account.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
