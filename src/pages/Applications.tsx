import React, { useState, useEffect } from 'react';
import { apiRequest } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { Briefcase, MapPin, Calendar, Clock, CheckCircle, XCircle, AlertCircle, ChevronRight, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Applications() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<any[]>([
    { id: 1, job_id: 1, title: 'Senior Care Assistant', company_name: 'Rohoboth Care', location: 'London', applied_at: new Date().toISOString(), status: 'applied' },
    { id: 2, job_id: 2, title: 'Registered Nurse', company_name: 'Graceful Living', location: 'Manchester', applied_at: new Date().toISOString(), status: 'interviewing' },
  ]);

  useEffect(() => {
    if (user) {
      // fetchApplications(); // Disabled for demo
    }
  }, [user]);

  const fetchApplications = async () => {
    try {
      const data = await apiRequest(`/applications?user_id=${user?.id}`);
      setApplications(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleWithdraw = async (id: number) => {
    if (confirm('Are you sure you want to withdraw this application?')) {
      try {
        // await apiRequest(`/applications/${id}`, { method: 'DELETE' });
        setApplications(applications.filter(app => app.id !== id));
      } catch (err) {
        setApplications(applications.filter(app => app.id !== id));
      }
    }
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'applied': return 'bg-gold-400/10 text-gold-400 border-gold-400/20';
      case 'reviewing': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'interviewing': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'offered': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'rejected': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-zinc-800 text-zinc-400 border-zinc-700';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-zinc-900/50 p-6 rounded-2xl border border-gold-900/20 backdrop-blur-sm">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gold-400 tracking-tighter uppercase whitespace-nowrap">My Applications</h1>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mt-1">Track your career progress</p>
        </div>
        <Link to="/jobs" className="bg-gold-400 text-black px-5 md:px-6 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs tracking-widest hover:bg-gold-300 transition-all uppercase shadow-lg w-fit">
          Browse Jobs
        </Link>
      </div>

      <div className="grid gap-6">
        {applications.map((app) => (
          <div key={app.id} className="bg-zinc-900/50 p-6 md:p-8 rounded-[2rem] border border-gold-900/10 backdrop-blur-sm hover:border-gold-400/30 transition-all group relative overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between gap-6 relative z-10">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="h-12 w-12 md:h-16 md:w-16 rounded-xl md:rounded-2xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 group-hover:border-gold-400/30 transition-all shrink-0">
                  <Briefcase className="h-6 w-6 md:h-7 md:w-7 text-gold-600" />
                </div>
                <div className="min-w-0">
                  <Link to={`/jobs/${app.job_id}`} className="text-lg md:text-xl font-black text-zinc-100 group-hover:text-gold-400 transition-colors uppercase tracking-tight truncate block">
                    {app.title}
                  </Link>
                  <p className="text-gold-600 font-bold uppercase tracking-widest text-[9px] md:text-[10px] mt-1">{app.company_name}</p>

                  <div className="flex flex-wrap gap-3 md:gap-4 mt-4 md:mt-6">
                    <span className="flex items-center text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-widest bg-zinc-950 px-2.5 md:px-3 py-1 md:py-1.5 rounded-lg border border-gold-900/5">
                      <MapPin className="h-3 w-3 mr-1.5 md:mr-2 text-gold-600" /> {app.location}
                    </span>
                    <span className="flex items-center text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-widest bg-zinc-950 px-2.5 md:px-3 py-1 md:py-1.5 rounded-lg border border-gold-900/5">
                      <Calendar className="h-3 w-3 mr-1.5 md:mr-2 text-gold-600" /> {new Date(app.applied_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 border-t border-gold-900/5 pt-4 md:border-t-0 md:pt-0">
                <div className="flex items-center gap-4">
                  <span className={`px-4 md:px-5 py-1.5 md:py-2 rounded-lg md:rounded-xl text-[8px] md:text-[10px] font-black uppercase tracking-widest border ${getStatusStyles(app.status)}`}>
                    {app.status}
                  </span>
                  <button
                    onClick={() => handleWithdraw(app.id)}
                    className="h-9 w-9 md:h-11 md:w-11 rounded-lg md:rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 hover:border-red-500 text-zinc-600 hover:text-red-500 transition-all"
                  >
                    <Trash2 className="h-4 w-4 md:h-5 md:w-5" />
                  </button>
                </div>
                <Link to={`/jobs/${app.job_id}`} className="text-[9px] md:text-[10px] font-black text-gold-600 hover:text-gold-400 uppercase tracking-widest flex items-center transition-colors">
                  View <ChevronRight className="h-3 w-3 ml-0.5 md:ml-1" />
                </Link>
              </div>
            </div>

            {/* Status Timeline (Visual) */}
            <div className="mt-8 pt-8 border-t border-gold-900/5 relative">
              <div className="flex items-center justify-between text-[8px] font-black uppercase tracking-widest relative">
                <div className="absolute top-[15px] left-0 w-full h-[2px] bg-zinc-950 -z-0"></div>

                {['applied', 'reviewing', 'interviewing', 'offered'].map((step, i) => {
                  const stepsOrder = ['applied', 'reviewing', 'interviewing', 'offered', 'rejected'];
                  const currentIdx = stepsOrder.indexOf(app.status);
                  const isCompleted = currentIdx >= i && app.status !== 'rejected';
                  const isCurrent = app.status === step;

                  return (
                    <div key={step} className="flex flex-col items-center gap-3 relative z-10 bg-zinc-900/50 px-2">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center border-4 border-zinc-900 transition-all ${isCompleted ? 'bg-gold-400' : 'bg-zinc-800'
                        } ${isCurrent ? 'ring-4 ring-gold-400/20 scale-110' : ''}`}>
                        {isCompleted && <CheckCircle className="h-4 w-4 text-black stroke-[3px]" />}
                      </div>
                      <span className={`transition-colors ${isCompleted ? 'text-gold-400' : 'text-zinc-600'}`}>
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}

        {applications.length === 0 && (
          <div className="text-center py-24 bg-zinc-900/50 rounded-[3rem] border border-gold-900/10 backdrop-blur-sm">
            <Briefcase className="h-16 w-16 mx-auto mb-6 text-zinc-800 opacity-20" />
            <p className="text-zinc-500 font-black uppercase tracking-[0.2em] text-xs">No applications found.</p>
            <Link to="/jobs" className="inline-block mt-8 bg-gold-400 text-black px-8 py-4 rounded-2xl font-black text-xs tracking-widest hover:bg-gold-300 transition-all uppercase shadow-xl shadow-gold-400/10">
              Browse Opportunities
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
