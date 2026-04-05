function AppointmentCard({ appointment }) {
  if (!appointment) return null;

  return (
    <div className="glass p-8 relative overflow-hidden transition-all duration-500 text-slate-800 dark:text-gray-100">
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 dark:bg-blue-400/20 rounded-bl-full blur-3xl z-0 pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6 pb-6 border-b border-slate-200/60 dark:border-white/10">
          <div>
            <p className="text-xs text-slate-500 dark:text-gray-400 mb-1 font-bold uppercase tracking-wider">Patient</p>
            <p className="text-2xl font-bold capitalize text-slate-800 dark:text-white">{appointment.patientName || 'Not Specified'}</p>
          </div>
          <div className="text-right">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 rounded-full text-xs font-bold font-mono border border-blue-200 dark:border-blue-700 shadow-sm">
              {appointment.appointmentId}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-y-8 gap-x-4">
          <div className="bg-white/40 dark:bg-[#1f2937]/50 p-4 rounded-xl border border-white/50 dark:border-gray-600/50 shadow-sm">
            <p className="text-xs text-slate-500 dark:text-gray-400 mb-1 font-bold uppercase tracking-wider">Doctor</p>
            <p className="font-bold text-lg flex items-center gap-2 text-slate-800 dark:text-white">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 dark:bg-blue-400 shadow-sm"></span>
              {appointment.doctor}
            </p>
          </div>
          
          <div className="bg-white/40 dark:bg-[#1f2937]/50 p-4 rounded-xl border border-white/50 dark:border-gray-600/50 shadow-sm">
            <p className="text-xs text-slate-500 dark:text-gray-400 mb-1 font-bold uppercase tracking-wider">Department</p>
            <p className="font-bold text-lg text-slate-800 dark:text-white">{appointment.department || 'General'}</p>
          </div>

          <div className="bg-white/40 dark:bg-[#1f2937]/50 p-4 rounded-xl border border-white/50 dark:border-gray-600/50 shadow-sm">
            <p className="text-xs text-slate-500 dark:text-gray-400 mb-1 font-bold uppercase tracking-wider">Date</p>
            <p className="font-bold text-lg text-slate-800 dark:text-white">{appointment.date}</p>
          </div>

          <div className="bg-white/40 dark:bg-[#1f2937]/50 p-4 rounded-xl border border-white/50 dark:border-gray-600/50 shadow-sm">
            <p className="text-xs text-slate-500 dark:text-gray-400 mb-1 font-bold uppercase tracking-wider">Time</p>
            <p className="font-bold text-xl text-blue-600 dark:text-blue-400">{appointment.time}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppointmentCard;
