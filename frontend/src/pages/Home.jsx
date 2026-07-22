import React, { useState, useEffect } from 'react';
import { 
  Server, 
  Database, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  Sparkles, 
  Globe, 
  Compass, 
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import LogisticsAnalyzer from '../components/LogisticsAnalyzer';


export default function Home() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastChecked, setLastChecked] = useState(null);

  const fetchStatus = async () => {
    setLoading(true);
    setError(null);
    try {
      // Endpoint call to Express backend
      const res = await fetch('/api/status');
      if (!res.ok) {
        throw new Error(`Błąd HTTP: ${res.status}`);
      }
      const data = await res.json();
      setHealth(data);
      setLastChecked(new Date().toLocaleTimeString('pl-PL'));
    } catch (err) {
      setError(err.message || 'Nie można połączyć się z backendem Express (port 5000)');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col justify-between relative overflow-hidden">
      {/* Decorative Glow Background Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none translate-y-1/2"></div>

      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/20">
              <Compass className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
                SmartTrip Architect
              </h1>
              <p className="text-xs text-slate-400 font-medium">Środowisko Deweloperskie MERN • Etap 1</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Sparkles className="w-3.5 h-3.5" /> Proof of Concept
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 flex-1 flex flex-col justify-center w-full relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-3">
            Status Połączenia Środowiska MERN
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Poniższy panel weryfikuje pełny przepływ danych pomiędzy klientem **React (Vite)**, serwerem **Node.js/Express** oraz bazą danych **MongoDB**.
          </p>
        </div>

        {/* Proof of Concept Status Banner */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-xl mb-8 relative">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-left">
              <div className={`p-4 rounded-2xl ${
                health?.database?.connected 
                  ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
                  : health 
                    ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
                    : 'bg-rose-500/10 border border-rose-500/30 text-rose-400'
              }`}>
                {health?.database?.connected ? (
                  <CheckCircle2 className="w-10 h-10" />
                ) : health ? (
                  <AlertTriangle className="w-10 h-10" />
                ) : (
                  <XCircle className="w-10 h-10" />
                )}
              </div>

              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
                  Główny Komunikat Systemowy
                </span>
                <h3 className="text-lg md:text-xl font-bold text-white mt-0.5">
                  {loading 
                    ? 'Sprawdzanie komunikacji z serwerem...' 
                    : error 
                      ? 'Brak połączenia z backendem Express' 
                      : health?.message || 'Nieokreślony status'}
                </h3>
                {lastChecked && (
                  <p className="text-xs text-slate-400 mt-1">
                    Ostatnie sprawdzenie: <span className="font-mono text-slate-300">{lastChecked}</span>
                  </p>
                )}
              </div>
            </div>

            <button
              onClick={fetchStatus}
              disabled={loading}
              className="w-full md:w-auto px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/50 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer active:scale-95"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Odświeżanie...' : 'Odśwież Status'}
            </button>
          </div>
        </div>

        {/* Stack Status Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Frontend Status */}
          <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-5 hover:border-slate-700 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <Globe className="w-5 h-5 text-cyan-400" />
                <span className="font-semibold text-sm text-slate-200">Frontend (React 18)</span>
              </div>
              <span className="px-2 py-0.5 rounded text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                Vite :5173
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Interfejs użytkownika oparty na Vite + React & Tailwind CSS działa poprawnie.
            </p>
            <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center gap-2 text-xs font-medium text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Aktywny (Client Side)
            </div>
          </div>

          {/* Backend Status */}
          <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-5 hover:border-slate-700 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <Server className="w-5 h-5 text-indigo-400" />
                <span className="font-semibold text-sm text-slate-200">Backend (Express)</span>
              </div>
              <span className="px-2 py-0.5 rounded text-xs font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                Port :5000
              </span>
            </div>
            <p className="text-xs text-slate-400">
              API Server odbiera zapytania i zwraca dane JSON na punkcie <code className="text-indigo-300">/api/status</code>.
            </p>
            <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center gap-2 text-xs font-medium">
              {health ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="text-emerald-400">Express Połączony</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  <span className="text-rose-400">Rozłączony</span>
                </>
              )}
            </div>
          </div>

          {/* MongoDB Status */}
          <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-5 hover:border-slate-700 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <Database className="w-5 h-5 text-emerald-400" />
                <span className="font-semibold text-sm text-slate-200">Baza Danych (MongoDB)</span>
              </div>
              <span className={`px-2 py-0.5 rounded text-xs font-mono border ${
                health?.database?.connected 
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
              }`}>
                {health?.database?.state || 'brak danych'}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Łącznik Mongoose obsługuje komunikację z MongoDB Atlas lub bazą lokalną.
            </p>
            <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center gap-2 text-xs font-medium">
              {health?.database?.connected ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="text-emerald-400">Baza Połączona</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                  <span className="text-amber-400">Oczekuje na Atlas URI (.env)</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* MongoDB Atlas Setup Helper Box */}
        {(!health?.database?.connected) && (
          <div className="mt-8 bg-indigo-950/40 border border-indigo-500/30 rounded-xl p-5 text-left text-xs text-slate-300">
            <div className="flex items-center gap-2 font-bold text-indigo-300 text-sm mb-2">
              <ShieldCheck className="w-4 h-4" />
              Wskazówka konfiguracji MongoDB Atlas:
            </div>
            <ol className="list-decimal list-inside space-y-1 text-slate-400">
              <li>Stwórz darmowy klaster (M0) na <a href="https://www.mongodb.com/cloud/atlas" target="_blank" rel="noreferrer" className="text-indigo-400 underline">MongoDB Atlas</a>.</li>
              <li>W zakładce <strong>Network Access</strong> dodaj adres <code className="text-indigo-300 font-mono">0.0.0.0/0</code>.</li>
              <li>Wklej swój Connection String w pliku <code className="text-indigo-300 font-mono">backend/.env</code> zmiennej <code className="text-indigo-300 font-mono">MONGODB_URI</code>.</li>
            </ol>
          </div>
        )}

        {/* Agregator Usług Zewnętrznych: Nager.Date & Google Maps Distance Matrix */}
        <div className="mt-12 pt-8 border-t border-slate-800/80">
          <LogisticsAnalyzer />
        </div>
      </main>


      {/* Footer */}
      <footer className="border-t border-slate-800/60 py-4 text-center text-xs text-slate-500">
        SmartTrip Architect • Etap 1: Środowisko MERN (MongoDB + Express + React + Node.js)
      </footer>
    </div>
  );
}
