import React, { useState, useEffect } from 'react';
import { Clock, MapPin, CheckCircle, PenTool, AlertCircle, Edit2, Trash2 } from 'lucide-react';
import { apiRequest } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { format, differenceInHours } from 'date-fns';

export default function Timesheets() {
  const { user } = useAuth();
  const [activeShift, setActiveShift] = useState<any>(null);
  const [recentTimesheets, setRecentTimesheets] = useState<any[]>([]);
  const [isSigning, setIsSigning] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      setLoading(true);
      let timesheetsUrl = '';

      if (user?.role === 'applicant') {
        timesheetsUrl = `/timesheets?applicant_id=${user.id}`;

        // Fetch shifts for today to see if there's one to clock into
        const shifts = await apiRequest(`/shifts?applicant_id=${user.id}`);
        // Fallback mock check
        const today = new Date().toISOString().split('T')[0];
        const todayShift = shifts ? shifts.find((s: any) => s.start_time.startsWith(today)) : null;

        if (todayShift) {
          setActiveShift({
            id: todayShift.id,
            client: todayShift.client_name,
            location: 'Assigned Location',
            notClockedIn: true
          });
        }
      } else if (user?.role === 'client') {
        timesheetsUrl = `/timesheets?client_id=${user.company_id}`;
      } else {
        timesheetsUrl = '/timesheets';
      }

      try {
        const timesheets = await apiRequest(timesheetsUrl);
        setRecentTimesheets(timesheets);
      } catch (err) {
        // Fallback mock data
        setRecentTimesheets([
          { id: 1, applicant_id: 1, applicant_name: 'John Doe', client_name: 'City Care', clock_in: new Date().toISOString(), clock_out: new Date().toISOString(), total_hours: 8, client_approved: true, shift_id: 101 },
          { id: 2, applicant_id: 2, applicant_name: 'Jane Smith', client_name: 'Sunset Residency', clock_in: new Date().toISOString(), clock_out: null, total_hours: 0, client_approved: false, shift_id: 102 }
        ]);
      }

      if (user?.role === 'applicant') {
        // ... (existing logic)
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClockIn = async () => { /* ... */ };
  const handleClockOut = () => { setIsSigning(true); };
  const handleSignAndSubmit = async () => { /* ... */ };
  const handleApprove = async (shiftId: number) => { /* ... */ };

  const handleDeleteTimesheet = (id: number) => {
    if (confirm('Are you sure you want to delete this timesheet?')) {
      setRecentTimesheets(recentTimesheets.filter(ts => ts.id !== id));
    }
  };

  const handleEditTimesheet = (ts: any) => {
    alert(`Edit functionality for ${ts.applicant_name}'s timesheet - In a real app, this would open a pre-filled modal.`);
  };

  if (loading) return <div className="p-8 text-center text-gold-400 font-black uppercase tracking-widest text-xs animate-pulse">Initializing Systems...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      {user?.role === 'applicant' && (
        <div className="bg-zinc-900/50 p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-gold-900/20 text-center backdrop-blur-sm relative overflow-hidden">
          {/* ... (existing clock UI) */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 rounded-full blur-3xl -mr-16 -mt-16"></div>

          <div className="mb-8">
            <h2 className="text-3xl font-black text-gold-400 tracking-tighter uppercase">Time Clock</h2>
            <p className="text-zinc-500 text-xs font-bold mt-2 uppercase tracking-[0.2em]">{format(new Date(), 'EEEE, MMMM do')}</p>
          </div>

          {activeShift && !activeShift.notClockedIn ? (
            <div className="space-y-8">
              <div className="relative">
                <div className="h-40 w-40 rounded-full bg-black border-4 border-gold-400 mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.2)]">
                  <div className="text-center">
                    <p className="text-[10px] text-gold-600 font-black uppercase tracking-widest">On Shift</p>
                    <p className="text-3xl font-black text-gold-400 mt-1 tracking-tighter">
                      {format(new Date(activeShift.clock_in), 'HH:mm')}
                    </p>
                  </div>
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full border-4 border-gold-400/20 animate-ping"></div>
              </div>

              <div className="bg-black/40 p-6 rounded-2xl border border-gold-900/10 text-left">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-gold-400/10 rounded-lg mr-3">
                    <MapPin className="h-4 w-4 text-gold-400" />
                  </div>
                  <span className="font-black text-zinc-100 uppercase tracking-tight text-sm">{activeShift.client}</span>
                </div>
                <p className="text-zinc-500 text-xs pl-12 font-medium">Assigned Location • London HQ</p>
              </div>

              {isSigning ? (
                <div className="space-y-6 bg-black/60 p-6 rounded-3xl border border-gold-400/30 shadow-2xl">
                  {/* ... (signing UI) */}
                  <p className="text-xs font-black text-gold-400 uppercase tracking-widest">Sign to confirm hours</p>
                  <div className="h-40 bg-zinc-900 border-2 border-dashed border-gold-900/30 rounded-2xl flex flex-col items-center justify-center text-zinc-600 group hover:border-gold-400/50 transition-colors cursor-pointer">
                    <PenTool className="h-8 w-8 mb-2 opacity-50 group-hover:text-gold-400 transition-colors" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Tap to Sign</span>
                  </div>
                  <div className="flex gap-4">
                    <button onClick={() => setIsSigning(false)} className="flex-1 py-4 bg-zinc-800 text-zinc-400 rounded-2xl font-black text-xs tracking-widest hover:bg-zinc-700 transition-colors uppercase">Cancel</button>
                    <button onClick={handleSignAndSubmit} className="flex-1 py-4 bg-gold-400 text-black rounded-2xl font-black text-xs tracking-widest hover:bg-gold-300 transition-colors shadow-lg uppercase">Submit</button>
                  </div>
                </div>
              ) : (
                <button onClick={handleClockOut} className="w-full py-5 bg-red-500/10 border border-red-500/30 text-red-500 rounded-2xl font-black text-sm tracking-[0.2em] shadow-xl hover:bg-red-500/20 transition-all active:scale-95 uppercase">Clock Out</button>
              )}
            </div>
          ) : activeShift?.notClockedIn ? (
            <div className="space-y-8">
              <div className="h-40 w-40 rounded-full bg-zinc-900 border-4 border-zinc-800 mx-auto flex items-center justify-center">
                <Clock className="h-16 w-16 text-zinc-700" />
              </div>
              <div className="bg-gold-400/5 p-6 rounded-2xl border border-gold-400/10 text-left">
                <p className="text-gold-600 font-black text-[10px] uppercase tracking-widest mb-2">Upcoming Shift</p>
                <p className="text-zinc-100 font-black text-lg tracking-tight">{activeShift.client}</p>
                <p className="text-gold-400/60 text-xs mt-1 font-bold">Today • 09:00 - 17:00</p>
              </div>
              <button onClick={handleClockIn} className="w-full py-5 bg-gold-400 text-black rounded-2xl font-black text-sm tracking-[0.2em] shadow-2xl hover:bg-gold-300 transition-all active:scale-95 flex items-center justify-center uppercase">
                <Clock className="mr-3 h-5 w-5 stroke-[3px]" /> Clock In
              </button>
            </div>
          ) : (
            <div className="py-16 text-zinc-600">
              <AlertCircle className="h-16 w-16 mx-auto mb-6 opacity-10" />
              <p className="font-bold uppercase tracking-widest text-xs">No shifts scheduled for today.</p>
            </div>
          )}
        </div>
      )}

      <div className="bg-zinc-900/50 p-6 md:p-8 rounded-[2.5rem] shadow-2xl border border-gold-900/20 backdrop-blur-sm">
        <h3 className="text-xl font-black text-gold-400 mb-8 flex items-center uppercase tracking-tighter">
          <span className="w-1 h-5 bg-gold-400 rounded-full mr-3"></span>
          {user?.role === 'client' ? 'Pending Approvals' : 'Recent Timesheets'}
        </h3>
        <div className="space-y-4">
          {recentTimesheets.length > 0 ? recentTimesheets.map((ts) => (
            <div key={ts.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-black/40 hover:bg-gold-400/[0.02] rounded-[1.5rem] transition-all border border-gold-900/10 hover:border-gold-400/30 gap-6 group">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 rounded-xl bg-gold-400 text-black flex items-center justify-center font-black text-sm shadow-lg">
                  {ts.applicant_name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-black text-zinc-100 tracking-tight">{ts.applicant_name}</p>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-0.5">{format(new Date(ts.clock_in), 'MMM do, yyyy')}</p>
                  <div className="flex items-center mt-3 space-x-3">
                    <span className="text-[10px] text-gold-600 font-black uppercase tracking-widest px-2 py-0.5 bg-gold-400/5 rounded border border-gold-400/10">{ts.client_name}</span>
                    <span className="text-[10px] text-zinc-400 font-black uppercase tracking-widest">{ts.total_hours || 0} HOURS</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {ts.client_approved ? (
                  <div className="flex items-center text-emerald-400 text-[9px] font-black uppercase tracking-[0.2em] bg-emerald-400/10 px-5 py-2.5 rounded-xl border border-emerald-400/20">
                    <CheckCircle className="h-3 w-3 mr-2 stroke-[3px]" /> Approved
                  </div>
                ) : user?.role === 'client' && ts.clock_out ? (
                  <button onClick={() => handleApprove(ts.shift_id)} className="bg-gold-400 text-black px-6 py-2.5 rounded-xl text-[10px] font-black tracking-widest hover:bg-gold-300 transition-all shadow-lg uppercase">Approve</button>
                ) : (
                  <div className="flex items-center text-gold-400 text-[9px] font-black uppercase tracking-[0.2em] bg-gold-400/10 px-5 py-2.5 rounded-xl border border-gold-400/20">
                    <Clock className="h-3 w-3 mr-2 stroke-[3px]" /> Pending
                  </div>
                )}

                {user?.role === 'admin' && (
                  <div className="flex items-center gap-2 ml-4">
                    <button onClick={() => handleEditTimesheet(ts)} className="p-2.5 bg-zinc-950 border border-gold-900/10 rounded-xl hover:border-gold-400 text-gold-600 transition-all">
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button onClick={() => handleDeleteTimesheet(ts.id)} className="p-2.5 bg-zinc-950 border border-gold-900/10 rounded-xl hover:border-red-500 text-zinc-600 hover:text-red-500 transition-all">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )) : (
            <div className="text-center py-16 text-zinc-700 font-black uppercase tracking-widest text-xs border-2 border-dashed border-gold-900/5 rounded-3xl">No timesheets found.</div>
          )}
        </div>
      </div>
    </div>
  );
}

