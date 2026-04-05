import { useState } from 'react';

function CallPanel() {
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, active, error
  const [errorMsg, setErrorMsg] = useState('');

  const initiateCall = async (e) => {
    e.preventDefault();
    if (!phone) return;

    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('http://localhost:8081/api/start-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone })
      });

      if (!res.ok) throw new Error('Failed to start call');
      
      setStatus('active');
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMsg('Could not connect to server. Ensure backend is running.');
    }
  };

  return (
    <div className="glass p-8 animate-slide-up relative z-10 w-full">
      <h3 className="text-xl font-bold mb-6 flex justify-between items-center text-slate-800 dark:text-gray-100">
        <span>Book Appointment</span>
        {status === 'active' && (
          <span className="flex items-center text-xs bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300 px-3 py-1 rounded-full border border-green-200 dark:border-green-500/30 font-bold shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            Call in Progress
          </span>
        )}
      </h3>

      <form onSubmit={initiateCall} className="flex flex-col gap-5">
        <div>
          <label className="block text-sm text-slate-600 dark:text-gray-400 mb-2 font-bold uppercase tracking-wider">Phone Number</label>
          <div className="relative">
            <input 
              type="tel" 
              placeholder="+91 9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={status === 'loading' || status === 'active'}
              className="w-full bg-white/50 dark:bg-[#1f2937]/80 border border-slate-200 dark:border-gray-600 rounded-xl px-4 py-3 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500/50 dark:focus:ring-blue-500/40 dark:focus:border-blue-400 transition-all disabled:opacity-50 font-medium"
              required
            />
          </div>
        </div>

        {errorMsg && (
          <div className="text-red-700 dark:text-red-300 text-sm bg-red-50 dark:bg-red-900/30 p-4 rounded-xl border border-red-200 dark:border-red-800/50 shadow-sm font-medium">
            {errorMsg}
          </div>
        )}

        <button 
          type="submit"
          disabled={status === 'loading' || status === 'active' || !phone}
          className={`w-full py-4 rounded-xl font-bold text-white transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 shadow-md ${
            status === 'active' 
              ? 'bg-slate-400 dark:bg-slate-700 cursor-not-allowed opacity-70'
              : 'bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-400 hover:shadow-lg hover:shadow-blue-500/30 dark:hover:shadow-blue-500/20'
          }`}
        >
          {status === 'loading' ? (
             <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
          ) : status === 'active' ? (
             'Waiting for Bolna AI...'
          ) : (
             'Start Appointment Call'
          )}
        </button>
      </form>
    </div>
  );
}

export default CallPanel;
