import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="border-b border-stone-200 pb-4">
        <h1 className="text-2xl font-bold text-stone-900">Privacy Policy</h1>
        <p className="text-xs text-stone-500 mt-1">Last revised: November 2026</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded p-4 text-xs text-amber-800">
        <strong>Exposition Notice:</strong> This policy governs the Body Measurement Vault application created for academic exposition and individual sizing utility. Please review before public commercial launch.
      </div>

      <section className="space-y-3 text-xs sm:text-sm text-stone-700 leading-relaxed">
        <h2 className="text-base font-semibold text-stone-900">1. Information We Collect</h2>
        <p>
          We collect personal identification data provided directly through Google OAuth 2.0 (OpenID Connect), including your name, email address, profile picture URL, and your Google unique identifier.
        </p>
        <p>
          We also collect and store the body measurements you voluntarily record, including circumferences, lengths, widths, notes, and preferred display units.
        </p>

        <h2 className="text-base font-semibold text-stone-900">2. How Information Is Used</h2>
        <p>
          Your personal data is used solely to provide personal measurement retrieval for sizing online clothing and tracking personal fitness metrics. We do not sell, rent, license, or transmit your body measurements to advertisers, retailers, or third parties.
        </p>

        <h2 className="text-base font-semibold text-stone-900">3. Data Isolation and Storage Security</h2>
        <p>
          Each user's records are strictly isolated. Database queries are validated using authenticated server-side sessions, preventing unauthorized access across accounts. Sessions are maintained via secure HttpOnly cookies.
        </p>

        <h2 className="text-base font-semibold text-stone-900">4. Data Export and Deletion</h2>
        <p>
          You have full ownership of your data. You may download your measurements anytime in standard CSV or JSON format, clear individual measurements, or permanently purge your account and records via the Settings page.
        </p>
      </section>
    </div>
  );
}
