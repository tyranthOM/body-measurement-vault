import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50 py-8 text-xs text-stone-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span>© {new Date().getFullYear()} Body Measurement Vault. All personal data is private and isolated.</span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/privacy" className="hover:text-stone-800 transition">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-stone-800 transition">
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
