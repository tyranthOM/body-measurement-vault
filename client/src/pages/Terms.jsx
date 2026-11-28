import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, CheckCircle2, AlertTriangle, ShieldCheck, ArrowLeft } from 'lucide-react';

export default function Terms() {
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
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">Legal Agreement</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Terms & Conditions</h1>
          <p className="text-xs text-slate-400 mt-2">Effective date: November 28, 2026 | Last updated: November 2026</p>
        </div>

        {/* Content Body */}
        <div className="p-8 sm:p-10 space-y-8 text-sm text-slate-700 leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing, browsing, or authenticating with Body Measurement Vault (&quot;Service&quot;, &quot;we&quot;, &quot;us&quot;), you confirm that you have read, understood, and agreed to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you should discontinue use of the Service immediately.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              2. Nature and Intended Use of the Service
            </h2>
            <p>
              Body Measurement Vault provides digital utility for self-reported body dimensions, canonical unit conversion, and reference storage designed to assist consumers in selecting appropriate clothing sizes during online retail transactions.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600 space-y-2">
              <p><strong>Non-Medical Disclaimer:</strong> This application is not a medical device, diagnostic system, clinical tool, or health prescription service. The measurement fields and metrics provided are intended strictly for personal sizing and basic fitness tracking.</p>
              <p><strong>Non-Tailoring Guarantee:</strong> Sizing definitions vary significantly across clothing manufacturers and brands. Storing measurements in this application does not constitute a legal guarantee that garments purchased from third-party retailers will fit.</p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              3. User Responsibilities & Conduct
            </h2>
            <p>
              As a user of the Service, you agree to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
              <li>Authenticate using an authentic Google account that you are authorized to use.</li>
              <li>Accurately measure and enter your own dimensions.</li>
              <li>Not attempt to disrupt, breach, bypass security checks, or access measurements belonging to other users.</li>
              <li>Not upload malicious code, reverse-engineer, or overload the application infrastructure.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">4. Account Termination & Data Erasure</h2>
            <p>
              You retain the right to terminate your account and erase all associated measurement records at any time directly through the application settings. We reserve the right to suspend or remove accounts that violate these terms or compromise system integrity.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">5. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, Body Measurement Vault and its developers shall not be liable for any indirect, incidental, punitive, or consequential damages resulting from your use of or inability to use the Service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">6. Modifications to Terms</h2>
            <p>
              We reserve the right to revise these Terms and Conditions periodically. Continued use of the Service following published updates constitutes acceptance of the modified terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">7. Contact Information</h2>
            <p>
              For legal inquiries or questions concerning these Terms, contact the application administrator at: <a href="mailto:ombhalerao29@gmail.com" className="text-blue-600 font-semibold hover:underline">ombhalerao29@gmail.com</a>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
