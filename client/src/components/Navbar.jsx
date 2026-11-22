import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, LogOut, Ruler, Shield, FileText } from 'lucide-react';

export default function Navbar() {
  const { user, loginWithGoogle, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="border-b border-stone-200 bg-white/90 backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded bg-stone-900 text-white flex items-center justify-center font-semibold text-sm">
            BV
          </div>
          <span className="font-semibold text-lg tracking-tight text-stone-900 group-hover:text-stone-700 transition">
            Body Measurement Vault
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <Link
                to="/dashboard"
                className="text-sm font-medium text-stone-700 hover:text-stone-900 px-3 py-1.5 rounded transition"
              >
                Dashboard
              </Link>
              <Link
                to="/settings"
                className="text-sm font-medium text-stone-700 hover:text-stone-900 px-3 py-1.5 rounded transition"
              >
                Settings
              </Link>
              <div className="h-4 w-[1px] bg-stone-200 mx-1" />
              <div className="flex items-center gap-2">
                {user.profilePicture ? (
                  <img
                    src={user.profilePicture}
                    alt={user.name}
                    className="w-7 h-7 rounded-full border border-stone-200 object-cover"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center text-xs font-medium text-stone-700 border border-stone-200">
                    {user.name?.charAt(0) || 'U'}
                  </div>
                )}
                <span className="text-xs font-medium text-stone-800 hidden sm:inline-block max-w-[120px] truncate">
                  {user.name}
                </span>
              </div>
              <button
                onClick={logout}
                title="Log out"
                className="p-1.5 text-stone-500 hover:text-stone-800 rounded border border-stone-200 hover:bg-stone-50 transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={loginWithGoogle}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-stone-900 hover:bg-stone-800 rounded transition shadow-xs"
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
                Sign In with Google
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
