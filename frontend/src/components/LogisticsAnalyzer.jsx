import React, { useState } from 'react';
import axios from 'axios';
import { MapPin, Calendar, Compass, Car, Train, Search, Loader2, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

const LogisticsAnalyzer = () => {
  const [origin, setOrigin] = useState('Warszawa');
  const [destination, setDestination] = useState('Kraków');
  const [startDate, setStartDate] = useState('2026-11-10');
  const [endDate, setEndDate] = useState('2026-11-12');

  const [loading, setLoading] = useState(false);
  const [responseData, setResponseData] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Wywołanie axios.post do nowego endpointu backendowego
      const response = await axios.post('/api/logistics/analyze', {
        origin,
        destination,
        startDate,
        endDate
      });

      setResponseData(response.data);
    } catch (err) {
      console.error('Błąd podczas wysyłania zapytania:', err);
      setError(
        err.response?.data?.message || err.message || 'Wystąpił błąd podczas komunikacji z serwerem'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-8">
      {/* Nagłówek sekcji */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          Krok 4: Agregator Zewnętrzny API
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-100 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
          Analiza Logistyczna i Święta Państwowe
        </h2>
        <p className="text-slate-400 text-sm max-w-2xl mx-auto">
          Przetestuj zintegrowany agregator backendowy łączący dane trasy w czasie rzeczywistym z Google Maps oraz listę świąt z Nager.Date API.
        </p>
      </div>

      {/* Formularz testowy z 4 polami */}
      <form onSubmit={handleSubmit} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Field 1: Skąd */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Skąd (Origin)
            </label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400" />
              <input
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="np. Warszawa"
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
              />
            </div>
          </div>

          {/* Field 2: Dokąd */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Dokąd (Destination)
            </label>
            <div className="relative">
              <Compass className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="np. Kraków"
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              />
            </div>
          </div>

          {/* Field 3: Data startu */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Data startu (Start Date)
            </label>
            <div className="relative">
              <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-400" />
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition"
              />
            </div>
          </div>

          {/* Field 4: Data końca */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Data końca (End Date)
            </label>
            <div className="relative">
              <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-400" />
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition"
              />
            </div>
          </div>
        </div>

        {/* Przycisk Sprawdź */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 hover:opacity-95 transition shadow-lg shadow-cyan-500/20 disabled:opacity-50 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Odpytywanie serwisów zewnętrznych (Promise.all)...</span>
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              <span>Sprawdź (Pobierz dane z Backend Agregatora)</span>
            </>
          )}
        </button>
      </form>

      {/* Komunikat o błędzie */}
      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-center gap-3 text-rose-300 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Prezentacja Wyników */}
      {responseData && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Visual Cards Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Driving Logistics Card */}
            <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs uppercase font-medium">Samochód (Driving)</span>
                <Car className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="text-xl font-bold text-slate-100">
                {responseData.logistics?.driving?.duration || 'Brak danych'}
              </div>
              <div className="text-xs text-slate-400">
                Dystans: <span className="text-slate-200">{responseData.logistics?.driving?.distance}</span>
              </div>
            </div>

            {/* Transit Logistics Card */}
            <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs uppercase font-medium">Komunikacja (Transit)</span>
                <Train className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="text-xl font-bold text-slate-100">
                {responseData.logistics?.transit?.duration || 'Brak danych'}
              </div>
              <div className="text-xs text-slate-400">
                Dystans: <span className="text-slate-200">{responseData.logistics?.transit?.distance}</span>
              </div>
            </div>

            {/* Holidays Found Card */}
            <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs uppercase font-medium">Święta Państwowe</span>
                <Calendar className="w-5 h-5 text-amber-400" />
              </div>
              <div className="text-xl font-bold text-slate-100">
                {responseData.holidaysFound?.length ?? 0} znalezione
              </div>
              <div className="text-xs text-slate-400 truncate">
                {responseData.holidaysFound?.length > 0
                  ? responseData.holidaysFound.map(h => h.localName).join(', ')
                  : 'Brak świąt w tym okresie'}
              </div>
            </div>
          </div>

          {/* Raw JSON View (<pre>) required by instructions */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Surowy Kontrakt JSON (Odebrany z POST /api/logistics/analyze)
              </h3>
              <span className="text-xs text-emerald-400 font-mono">Status: {responseData.status}</span>
            </div>
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 p-4 shadow-inner">
              <pre className="text-xs font-mono text-cyan-300 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-96">
                {JSON.stringify(responseData, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogisticsAnalyzer;
