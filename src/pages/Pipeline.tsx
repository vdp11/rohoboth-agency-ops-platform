import React, { useState, useEffect } from 'react';
import { apiRequest } from '../lib/api';
import { User, MapPin, Briefcase, MoreHorizontal, Edit2, Trash2 } from 'lucide-react';

// Note: react-beautiful-dnd might have strict mode issues in React 18.
// If it fails, we'll use a simpler list approach for now.

const STAGES = ['applied', 'reviewing', 'interviewing', 'offered', 'rejected'];

export default function Pipeline() {
  const [applications, setApplications] = useState<any[]>([
    { id: 1, candidate_name: 'Alex Rivera', job_title: 'Senior Care Assistant', status: 'applied', skills: 'Medical, Care, Ethics', applied_at: new Date().toISOString() },
    { id: 2, candidate_name: 'Jordan Smith', job_title: 'Registered Nurse', status: 'reviewing', skills: 'Nursing, ER, ICU', applied_at: new Date().toISOString() },
    { id: 3, candidate_name: 'Taylor Reed', job_title: 'Support Worker', status: 'interviewing', skills: 'Support, Patience, Driver', applied_at: new Date().toISOString() },
  ]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [selectedJob, setSelectedJob] = useState<string>('');

  useEffect(() => {
    fetchJobs();
    // fetchPipeline(); // Disabled for demo to use local state with mock data
  }, [selectedJob]);

  const fetchJobs = async () => {
    try {
      const data = await apiRequest('/jobs');
      setJobs(data);
    } catch (err) {
      console.error(err);
      setJobs([{ id: '1', title: 'Senior Care Assistant' }, { id: '2', title: 'Registered Nurse' }]);
    }
  };

  const handleStatusChange = async (appId: number, newStatus: string) => {
    try {
      // await apiRequest(`/applications/${appId}/status`, {
      //   method: 'PUT',
      //   body: JSON.stringify({ status: newStatus })
      // });
      setApplications(apps => apps.map(a =>
        a.id === appId ? { ...a, status: newStatus } : a
      ));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to remove this application?')) {
      setApplications(applications.filter(a => a.id !== id));
    }
  };

  const handleEdit = (app: any) => {
    alert(`Edit functionality for ${app.candidate_name} - In a real app, this would open a pre-filled modal.`);
  };

  // Group applications by status
  const columns = STAGES.reduce((acc, stage) => {
    acc[stage] = applications.filter(a => a.status === stage);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="h-full flex flex-col space-y-4 md:space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-900/50 p-6 rounded-2xl border border-gold-900/20 backdrop-blur-sm">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gold-400 tracking-tighter uppercase whitespace-nowrap">Recruitment Pipeline</h1>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mt-1">Track candidate progress</p>
        </div>
        <select
          className="px-4 py-3 bg-zinc-950 border border-gold-900/20 rounded-xl text-zinc-100 focus:ring-1 focus:ring-gold-400/50 outline-none transition-all text-sm font-bold uppercase tracking-widest"
          value={selectedJob}
          onChange={(e) => setSelectedJob(e.target.value)}
        >
          <option value="">All Active Postings</option>
          {jobs.map(job => (
            <option key={job.id} value={job.id}>{job.title}</option>
          ))}
        </select>
      </div>

      <div className="flex-1 overflow-x-auto custom-scrollbar">
        <div className="flex gap-6 h-full pb-6">
          {STAGES.map(stage => (
            <div key={stage} className="flex-1 flex flex-col bg-zinc-900/50 rounded-[2rem] border border-gold-900/20 min-w-[300px] backdrop-blur-sm h-full">
              <div className="p-5 border-b border-gold-900/10 flex justify-between items-center bg-black/40 rounded-t-[2rem] shrink-0">
                <h3 className="font-black text-gold-400 uppercase tracking-widest text-xs">{stage}</h3>
                <span className="bg-gold-400 text-black px-3 py-1 rounded-full text-[10px] font-black shadow-lg">
                  {columns[stage].length}
                </span>
              </div>

              <div className="p-4 flex-1 overflow-y-auto space-y-4 min-h-[400px]">
                {columns[stage].map(app => (
                  <div key={app.id} className="bg-zinc-950 p-5 rounded-2xl shadow-xl border border-gold-900/10 hover:border-gold-400/30 transition-all group relative overflow-hidden">
                    <div className="flex items-start justify-between mb-2">
                      <div className="font-black text-zinc-100 tracking-tight group-hover:text-gold-400 transition-colors">{app.candidate_name}</div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEdit(app)}
                          className="p-1.5 hover:bg-zinc-800 rounded-lg text-gold-600 transition-colors"
                        >
                          <Edit2 className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => handleDelete(app.id)}
                          className="p-1.5 hover:bg-zinc-800 rounded-lg text-zinc-600 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-4">{app.job_title}</div>

                    {app.skills && (
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {app.skills.split(',').slice(0, 3).map((skill: string, i: number) => (
                          <span key={i} className="px-2 py-1 bg-gold-400/5 text-gold-400/60 border border-gold-400/10 rounded-md text-[8px] font-black uppercase tracking-tighter">
                            {skill.trim()}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex justify-between items-center pt-4 border-t border-gold-900/10 mt-2">
                      <button
                        disabled={stage === STAGES[0]}
                        onClick={() => handleStatusChange(app.id, STAGES[STAGES.indexOf(stage) - 1])}
                        className="text-[9px] font-black text-zinc-600 hover:text-gold-400 disabled:opacity-0 transition-all uppercase tracking-widest flex items-center gap-1"
                      >
                        &larr; Prev
                      </button>
                      <button
                        disabled={stage === STAGES[STAGES.length - 1]}
                        onClick={() => handleStatusChange(app.id, STAGES[STAGES.indexOf(stage) + 1])}
                        className="text-[9px] font-black text-gold-400 hover:text-gold-300 disabled:opacity-0 transition-all uppercase tracking-widest flex items-center gap-1"
                      >
                        Next &rarr;
                      </button>
                    </div>
                  </div>
                ))}
                {columns[stage].length === 0 && (
                  <div className="h-32 flex items-center justify-center border-2 border-dashed border-gold-900/5 rounded-2xl">
                    <p className="text-[10px] text-zinc-800 font-black uppercase tracking-[0.2em]">Queue Empty</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
