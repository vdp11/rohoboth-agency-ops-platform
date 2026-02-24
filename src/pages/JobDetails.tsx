import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiRequest } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { MapPin, Briefcase, DollarSign, Calendar, CheckCircle, Bookmark, ArrowLeft, ChevronLeft, ShieldCheck } from 'lucide-react';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState<any>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    fetchJob();
    if (user) checkStatus();
  }, [id]);

  const fetchJob = async () => {
    try {
      const data = await apiRequest(`/jobs/${id}`);
      setJob(data);
    } catch (err) {
      console.error(err);
    }
  };

  const checkStatus = async () => {
    try {
      // Check if applied
      const apps = await apiRequest(`/applications?user_id=${user?.id}`);
      if (apps.find((a: any) => a.job_id === Number(id))) {
        setHasApplied(true);
      }

      // Check if saved
      const saved = await apiRequest(`/saved-jobs?user_id=${user?.id}`);
      if (saved.find((j: any) => j.id === Number(id))) {
        setIsSaved(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleApply = async () => {
    setIsApplying(true);
    try {
      await apiRequest(`/jobs/${id}/apply`, {
        method: 'POST',
        body: JSON.stringify({ user_id: user?.id })
      });
      setHasApplied(true);
    } catch (err) {
      alert('Failed to apply. You may have already applied.');
    } finally {
      setIsApplying(false);
    }
  };

  const toggleSave = async () => {
    try {
      if (isSaved) {
        await apiRequest(`/jobs/${id}/save`, {
          method: 'DELETE',
          body: JSON.stringify({ user_id: user?.id })
        });
        setIsSaved(false);
      } else {
        await apiRequest(`/jobs/${id}/save`, {
          method: 'POST',
          body: JSON.stringify({ user_id: user?.id })
        });
        setIsSaved(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!job) return (
    <div className="flex flex-col items-center justify-center py-20 animate-pulse">
      <div className="h-16 w-16 rounded-2xl bg-gold-400/20 mb-4"></div>
      <p className="text-gold-600 font-black uppercase tracking-widest text-xs">Loading Job Details...</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gold-600 hover:text-gold-400 font-black uppercase tracking-widest text-[10px] transition-colors"
      >
        <ChevronLeft className="h-4 w-4 mr-2" /> Back to Jobs
      </button>

      <div className="bg-zinc-900/50 rounded-[2.5rem] border border-gold-900/20 backdrop-blur-sm overflow-hidden shadow-2xl">
        {/* Header Section */}
        <div className="p-8 md:p-12 border-b border-gold-900/10 bg-gradient-to-br from-gold-400/5 to-transparent">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="flex items-center gap-6">
              <div className="h-20 w-20 rounded-2xl bg-gold-400 text-black flex items-center justify-center font-black text-3xl shadow-lg ring-4 ring-gold-400/10">
                {job.company_name.charAt(0)}
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-black text-zinc-100 tracking-tighter uppercase">{job.title}</h1>
                <p className="text-gold-600 font-black uppercase tracking-[0.2em] text-xs mt-2">{job.company_name}</p>
              </div>
            </div>

            <button
              onClick={toggleSave}
              className={`p-4 rounded-xl transition-all border ${isSaved ? 'bg-gold-400 text-black border-gold-400 shadow-lg' : 'bg-zinc-950 text-gold-600 border-gold-900/20 hover:bg-gold-400/10'
                }`}
            >
              <Bookmark className={`h-6 w-6 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="flex flex-wrap gap-4 mt-10">
            <span className="flex items-center px-4 py-2 bg-zinc-950/80 border border-gold-900/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-zinc-400">
              <MapPin className="h-3.5 w-3.5 mr-2 text-gold-600" /> {job.location}
            </span>
            <span className="flex items-center px-4 py-2 bg-zinc-950/80 border border-gold-900/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-zinc-400">
              <Briefcase className="h-3.5 w-3.5 mr-2 text-gold-600" /> {job.type}
            </span>
            <span className="flex items-center px-4 py-2 bg-gold-400/10 border border-gold-400/20 rounded-xl text-[10px] font-black uppercase tracking-widest text-gold-400">
              <DollarSign className="h-3.5 w-3.5 mr-1" />
              {job.salary_min.toLocaleString()} - {job.salary_max.toLocaleString()}
            </span>
            <span className="flex items-center px-4 py-2 bg-zinc-950/80 border border-gold-900/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-zinc-500">
              <Calendar className="h-3.5 w-3.5 mr-2 text-gold-600" />
              Posted {new Date(job.posted_at).toLocaleDateString()}
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="text-xl font-black text-zinc-100 uppercase tracking-tighter mb-4 flex items-center">
                <div className="w-1.5 h-6 bg-gold-400 mr-3 rounded-full"></div>
                About the Role
              </h2>
              <p className="text-zinc-400 leading-relaxed whitespace-pre-line text-sm font-medium">{job.description}</p>
            </section>

            <section>
              <h2 className="text-xl font-black text-zinc-100 uppercase tracking-tighter mb-4 flex items-center">
                <div className="w-1.5 h-6 bg-gold-400 mr-3 rounded-full"></div>
                Key Requirements
              </h2>
              <div className="grid gap-3">
                {job.requirements?.split(',').map((req: string, i: number) => (
                  <div key={i} className="flex items-center gap-3 bg-zinc-950/50 p-4 rounded-xl border border-gold-900/5 group hover:border-gold-400/20 transition-all">
                    <ShieldCheck className="h-5 w-5 text-gold-600 shrink-0" />
                    <span className="text-zinc-300 text-xs font-bold uppercase tracking-wide">{req.trim()}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Action Area */}
          <div className="space-y-6">
            <div className="bg-zinc-950/80 p-8 rounded-3xl border border-gold-900/20 shadow-inner">
              <h3 className="text-sm font-black text-zinc-100 uppercase tracking-widest mb-6">Application Status</h3>

              {hasApplied ? (
                <div className="w-full py-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Application Sent
                </div>
              ) : (
                <button
                  onClick={handleApply}
                  disabled={isApplying}
                  className="w-full py-5 bg-gold-400 text-black rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-gold-300 transition-all shadow-xl shadow-gold-400/10 disabled:opacity-50"
                >
                  {isApplying ? 'Processing...' : 'Apply Now'}
                </button>
              )}

              <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest text-center mt-6 leading-loose">
                By applying, you agree to our recruitment terms and data processing policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
