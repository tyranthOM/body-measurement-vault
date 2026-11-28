import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Eye, Database, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        
        {/* Header */}
        <div className="border-b border-slate-100 bg-slate-900 text-white p-8 sm:p-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white mb-6 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Application
          </Link>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <Shield className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">Legal Compliance</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Privacy Policy</h1>
          <p className="text-xs text-slate-400 mt-2">Effective date: November 28, 2026 | Last updated: November 2026</p>
        </div>

        {/* Content Body */}
        <div className="p-8 sm:p-10 space-y-8 text-sm text-slate-700 leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Eye className="w-4 h-4 text-blue-600" />
              1. Introduction & Scope
            </h2>
            <p>
              Body Measurement Vault (&quot;we&quot;, &quot;our&quot;, or &quot;the Service&quot;) operates as a personal web application allowing users to save, organize, and retrieve anatomical body dimensions for sizing and apparel shopping. This Privacy Policy outlines our transparent protocols regarding the collection, handling, and security of your personal data when using the Service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Database className="w-4 h-4 text-blue-600" />
              2. Information We Collect
            </h2>
            <p>
              When you authenticate with Body Measurement Vault using Google OAuth 2.0 (OpenID Connect), we collect and store only the minimal necessary identity data:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
              <li><strong>Google Profile Data:</strong> Full name, primary email address, profile photo URL, and unique Google account subject identifier.</li>
              <li><strong>Self-Reported Body Measurements:</strong> Measurement dimensions (circumferences, lengths, widths) entered by you voluntarily into your vault.</li>
              <li><strong>Account Preferences:</strong> Preferred display unit system (centimetres, inches, feet, or metres) and optional notes.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Lock className="w-4 h-4 text-blue-600" />
              3. Explicit Disclosure on Google User Data Usage
            </h2>
            <p>
              Measure-Vault accesses, uses, stores, and handles Google user data strictly in accordance with Google API Services User Data Policy, including the Limited Use requirements:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
              <li>
                <strong>How Measure-Vault Accesses Google Data:</strong> When you click &quot;Sign in with Google&quot;, you are redirected to Google&apos;s secure authorization page requesting consent to access only basic OpenID scopes (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">userinfo.email</code> and <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">userinfo.profile</code>).
              </li>
              <li>
                <strong>How Measure-Vault Uses Google Data:</strong>
                <ul className="list-circle pl-5 mt-1 space-y-1">
                  <li>Your <strong>Email Address</strong> and <strong>Google Subject ID</strong> are used solely to authenticate your account and ensure your body measurements remain strictly private and isolated to you.</li>
                  <li>Your <strong>Name</strong> and <strong>Profile Picture</strong> are used exclusively to personalize your in-app experience and top navigation header.</li>
                </ul>
              </li>
              <li>
                <strong>How Measure-Vault Stores Google Data:</strong> Your Google profile information is stored securely in our MongoDB Atlas database encrypted at rest. We never request, store, or have access to your Google account password or access tokens.
              </li>
              <li>
                <strong>Sharing & Third Parties:</strong> Measure-Vault <strong>does not share, transfer, disclose, or sell</strong> Google user data to any third-party advertisers, data brokers, or external entities.
              </li>
              <li>
                <strong>AI & Machine Learning Prohibition:</strong> Google user data is never used to train or fine-tune artificial intelligence models, machine learning models, or automated recommendation algorithms.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">4. Data Isolation & Security Measures</h2>
            <p>
              Each user&apos;s stored measurements are strictly isolated using MongoDB Atlas ObjectId references and unique compound database indexes. All incoming API queries strictly verify server-side authentication sessions via secure, encrypted HttpOnly session cookies. Direct cross-user access via manipulated URLs or request parameters is strictly blocked at the backend controller level.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">5. User Ownership & Data Deletion</h2>
            <p>
              You maintain total ownership over your data at all times:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
              <li><strong>Export:</strong> You may download a full export of your personal measurements in CSV or JSON format directly from your Settings page.</li>
              <li><strong>Deletion:</strong> You can delete individual measurements or permanently delete your account and all associated measurements from MongoDB with a single click.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">6. Contact Information</h2>
            <p>
              If you have any questions or privacy inquiries regarding Body Measurement Vault, you can reach out via email at: <a href="mailto:ombhalerao29@gmail.com" className="text-blue-600 font-semibold hover:underline">ombhalerao29@gmail.com</a>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
