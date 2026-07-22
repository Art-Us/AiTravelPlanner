import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, ShieldCheck, Key, FileText, LogOut } from 'lucide-react';

export default function Profile() {
  const { user, token, logout } = useAuth();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 shadow-2xl backdrop-blur-xl mb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-extrabold shadow-lg shadow-indigo-500/20">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
              <p className="text-sm text-slate-400 flex items-center gap-1.5 mt-0.5">
                <Mail className="w-3.5 h-3.5" /> {user?.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="http://localhost:5000/api-docs"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-indigo-300 rounded-xl text-xs font-semibold border border-slate-700 transition-colors flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Testuj Endpointy w Swagger UI
            </a>

            <button
              onClick={logout}
              className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 rounded-xl text-xs font-semibold border border-rose-500/20 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Wyloguj się
            </button>
          </div>
        </div>

        {/* Account Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-5">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold mb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Status Konta & Autoryzacji
            </div>
            <p className="text-sm font-semibold text-slate-200">Konto aktywne (Zalogowany JWT)</p>
            <p className="text-xs text-slate-500 mt-1">
              Token autoryzacyjny jest przechowywany w pamięci lokalnej (localStorage).
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-5">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold mb-2">
              <Calendar className="w-4 h-4 text-indigo-400" />
              Data Rejestracji
            </div>
            <p className="text-sm font-semibold text-slate-200">
              {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('pl-PL') : 'Brak danych'}
            </p>
            <p className="text-xs text-slate-500 mt-1">Konto utworzone w bazie danych MongoDB.</p>
          </div>
        </div>

        {/* JWT Token Debug Box */}
        <div className="mt-6 bg-slate-950/80 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300 mb-2">
            <Key className="w-4 h-4" />
            Twój Token JWT (Do testów w Swagger UI):
          </div>
          <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 font-mono text-[11px] text-indigo-200/80 break-all select-all">
            {token || 'Brak aktywnoście tokena'}
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            Możesz skopiować powyższy token i wkleić go po kliknięciu przycisku <strong>Authorize</strong> w konsoli Swagger UI (`http://localhost:5000/api-docs`), aby testować chronione endpointy.
          </p>
        </div>
      </div>
    </div>
  );
}
