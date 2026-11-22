import React from 'react';

export default function Terms() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="border-b border-stone-200 pb-4">
        <h1 className="text-2xl font-bold text-stone-900">Terms & Conditions</h1>
        <p className="text-xs text-stone-500 mt-1">Last revised: November 2026</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded p-4 text-xs text-amber-800">
        <strong>Exposition Notice:</strong> These terms govern user access to the Body Measurement Vault web application.
      </div>

      <section className="space-y-3 text-xs sm:text-sm text-stone-700 leading-relaxed">
        <h2 className="text-base font-semibold text-stone-900">1. Acceptance of Terms</h2>
        <p>
          By accessing or authenticating with Body Measurement Vault, you agree to these Terms and Conditions.
        </p>

        <h2 className="text-base font-semibold text-stone-900">2. Nature of the Application</h2>
        <p>
          Body Measurement Vault provides digital record keeping and unit conversion for self-reported body dimensions. It is not a medical device, nor does it provide healthcare recommendations, fitness prescriptions, or automatic tailoring guarantees.
        </p>

        <h2 className="text-base font-semibold text-stone-900">3. User Responsibility for Accuracy</h2>
        <p>
          Users are responsible for taking and verifying their own physical measurements. Sizing standards differ between clothing brands and manufacturers; this application acts solely as a personal reference repository.
        </p>

        <h2 className="text-base font-semibold text-stone-900">4. Account Security</h2>
        <p>
          Access is authenticated via Google OAuth 2.0. Users are responsible for maintaining the confidentiality and security of their Google credentials.
        </p>
      </section>
    </div>
  );
}
