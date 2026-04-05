import { useState, useEffect } from 'react';
import CallPanel from './components/CallPanel';
import AppointmentCard from './components/AppointmentCard';

function App() {
  const [appointment, setAppointment] = useState(null);
  const [theme, setTheme] = useState('light');

  // Apply theme to HTML tag for Tailwind
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Poll for latest appointment
  useEffect(() => {
    let interval;
    if (!appointment) {
      interval = setInterval(async () => {
        try {
          const res = await fetch('http://localhost:8081/api/appointments/latest');
          if (res.status === 200) {
            const data = await res.json();
            if (data && data.appointmentId) {
              setAppointment(data);
              clearInterval(interval);
            }
          }
        } catch (err) {
          // backend might not be running yet or no appointments
        }
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [appointment]);

  return (
    <div className={`min-h-screen p-6 md:p-12 flex flex-col items-center ${theme}`}>
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6">
        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="px-5 py-2.5 rounded-full font-bold border transition-all text-sm shadow-sm
                     dark:border-white/20 dark:text-gray-200 dark:hover:bg-white/10 dark:bg-black/40
                     border-blue-200 text-blue-800 hover:bg-blue-50 bg-white/80 backdrop-blur-sm"
        >
          {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      <header className="mb-12 text-center animate-fade-in mt-10">
        <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200 dark:border-blue-700/50 font-bold rounded-full text-sm mb-6 shadow-sm border border-blue-200">
          Bolna Voice Booking Demo
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-sky-500 dark:from-blue-400 dark:to-cyan-300 mb-6 tracking-tight drop-shadow-sm">
          TMH Hospital
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-lg md:text-xl max-w-2xl font-medium">
          Next-generation voice AI appointment booking system. Enter your phone number below and our Assistant will call you.
        </p>
      </header>

      <div className="w-full max-w-md flex flex-col gap-8 relative z-10">
        {!appointment ? (
          <CallPanel />
        ) : (
          <div className="animate-slide-up">
            <h2 className="text-2xl font-bold mb-4 text-center text-green-600 dark:text-green-400">Booking Confirmed!</h2>
            <AppointmentCard appointment={appointment} />
            <button 
              onClick={() => setAppointment(null)}
              className="mt-6 w-full py-4 rounded-2xl border border-blue-200 dark:border-white/20 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-white/10 transition-colors font-bold shadow-sm bg-white/80 dark:bg-black/40 backdrop-blur-sm"
            >
              Book Another Appointment
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
