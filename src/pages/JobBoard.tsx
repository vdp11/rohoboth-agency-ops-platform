import React, { useState, useEffect } from 'react';
import { apiRequest } from '../lib/api';
import { Search, MapPin, Briefcase, DollarSign, Filter, Bookmark, Plus, Edit2, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function JobBoard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<any[]>([]);
  const [filters, setFilters] = useState({
    query: '',
    location: '',
    type: '',
    min_salary: ''
  });
  const [savedJobs, setSavedJobs] = useState<Set<number>>(new Set());

  useEffect(() => {
    fetchJobs();
    if (user) fetchSavedJobs();
  }, [filters]);

  const fetchJobs = async () => {
    const params = new URLSearchParams();
    if (filters.query) params.append('query', filters.query);
    if (filters.location) params.append('location', filters.location);
    if (filters.type) params.append('type', filters.type);
    if (filters.min_salary) params.append('min_salary', filters.min_salary);

    try {
      const data = await apiRequest(`/jobs?${params.toString()}`);
      setJobs(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSavedJobs = async () => {
    try {
      const data = await apiRequest(`/saved-jobs?user_id=${user?.id}`);
      setSavedJobs(new Set(data.map((j: any) => j.id)));
    } catch (err) {
      console.error(err);
    }
  };

  const toggleSave = async (e: React.MouseEvent, jobId: number) => {
    e.preventDefault();
    e.stopPropagation();

    if (savedJobs.has(jobId)) {
      await apiRequest(`/jobs/${jobId}/save`, {
        method: 'DELETE',
        body: JSON.stringify({ user_id: user?.id })
      });
      const newSaved = new Set(savedJobs);
      newSaved.delete(jobId);
      setSavedJobs(newSaved);
    } else {
      await apiRequest(`/jobs/${jobId}/save`, {
        method: 'POST',
        body: JSON.stringify({ user_id: user?.id })
      });
      setSavedJobs(new Set(savedJobs).add(jobId));
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this job posting?')) {
      try {
        await apiRequest(`/jobs/${id}`, { method: 'DELETE' });
        setJobs(jobs.filter(j => j.id !== id));
      } catch (err) {
        // Fallback for demo if API fails
        setJobs(jobs.filter(j => j.id !== id));
      }
    }
  };

  const handleEdit = (e: React.MouseEvent, job: any) => {
    e.preventDefault();
    e.stopPropagation();
    alert(`Edit functionality for ${job.title} - In a real app, this would open a pre-filled form.`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-zinc-900/50 p-6 rounded-2xl border border-gold-900/20 backdrop-blur-sm">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gold-400 tracking-tighter uppercase whitespace-nowrap">Job Board</h1>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mt-1">Discover your next opportunity</p>
        </div>
        <div className="flex flex-wrap gap-3 md:gap-4">
          {user?.role !== 'applicant' && (
            <Link to="/jobs/new" className="bg-gold-400 text-black px-4 md:px-6 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs tracking-widest hover:bg-gold-300 flex items-center shadow-lg uppercase transition-all">
              <Plus className="h-4 w-4 mr-2 stroke-[3px]" /> Post Job
            </Link>
          )}
          <Link to="/applications" className="text-gold-400 font-black text-[10px] md:text-xs tracking-widest hover:text-gold-300 flex items-center uppercase transition-all px-2">
            My Applications &rarr;
          </Link>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-zinc-900/50 p-6 rounded-[2rem] shadow-xl border border-gold-900/20 space-y-6 backdrop-blur-sm">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gold-600" />
            <input
              type="text"
              placeholder="Search jobs..."
              className="w-full pl-12 pr-5 py-4 bg-zinc-950 border border-gold-900/20 rounded-2xl text-zinc-100 focus:ring-2 focus:ring-gold-400/50 outline-none transition-all font-bold text-sm"
              value={filters.query}
              onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            />
          </div>
          <div className="flex-1 relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gold-600" />
            <input
              type="text"
              placeholder="Location"
              className="w-full pl-12 pr-5 py-4 bg-zinc-950 border border-gold-900/20 rounded-2xl text-zinc-100 focus:ring-2 focus:ring-gold-400/50 outline-none transition-all font-bold text-sm"
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <select
            className="flex-1 px-5 py-4 bg-zinc-950 border border-gold-900/20 rounded-2xl text-zinc-100 focus:ring-2 focus:ring-gold-400/50 outline-none transition-all font-bold text-sm uppercase tracking-widest"
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          >
            <option value="">All Job Types</option>
            <option value="full-time">Full Time</option>
            <option value="part-time">Part Time</option>
            <option value="contract">Contract</option>
            <option value="temp">Temporary</option>
          </select>

          <div className="flex-1 relative">
            <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gold-600" />
            <input
              type="number"
              placeholder="Min Salary"
              className="w-full pl-12 pr-5 py-4 bg-zinc-950 border border-gold-900/20 rounded-2xl text-zinc-100 focus:ring-2 focus:ring-gold-400/50 outline-none transition-all font-bold text-sm"
              value={filters.min_salary}
              onChange={(e) => setFilters({ ...filters, min_salary: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Job List */}
      <div className="grid gap-6">
        {jobs.map((job) => (
          <div key={job.id} className="relative group">
            <Link to={`/jobs/${job.id}`} className="block">
              <div className="bg-zinc-900/50 p-6 md:p-8 rounded-[2rem] shadow-xl border border-gold-900/10 hover:border-gold-400/30 transition-all relative backdrop-blur-sm overflow-hidden">
                <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6 pr-24">
                  <div className="h-14 w-14 md:h-16 md:w-16 rounded-2xl bg-gold-400 text-black flex items-center justify-center font-black text-xl md:text-2xl shadow-lg shrink-0">
                    {job.company_name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg md:text-xl font-black text-zinc-100 tracking-tight group-hover:text-gold-400 transition-colors truncate">
                      {job.title}
                    </h3>
                    <p className="text-gold-600 font-bold uppercase tracking-widest text-[10px] mt-1">{job.company_name}</p>

                    <div className="flex flex-wrap gap-4 mt-6">
                      <span className="flex items-center text-[10px] font-black text-zinc-500 uppercase tracking-widest bg-zinc-950 px-3 py-1.5 rounded-lg border border-gold-900/10">
                        <MapPin className="h-3 w-3 mr-2 text-gold-600" /> {job.location}
                      </span>
                      {user?.role !== 'applicant' && (
                        <>
                          <span className="flex items-center text-[10px] font-black text-zinc-500 uppercase tracking-widest bg-zinc-950 px-3 py-1.5 rounded-lg border border-gold-900/10">
                            <Briefcase className="h-3 w-3 mr-2 text-gold-600" /> {job.type}
                          </span>
                          <span className="flex items-center text-[10px] font-black text-gold-400 uppercase tracking-widest bg-gold-400/5 px-3 py-1.5 rounded-lg border border-gold-400/10">
                            <DollarSign className="h-3 w-3 mr-1" />
                            {job.salary_min.toLocaleString()} - {job.salary_max.toLocaleString()}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Action Buttons Container */}
            <div className="absolute top-6 right-6 md:top-8 md:right-8 flex gap-2 z-10">
              {user?.role === 'applicant' && (
                <button
                  onClick={(e) => toggleSave(e, job.id)}
                  className={`p-2.5 md:p-3 rounded-xl transition-all border ${savedJobs.has(job.id) ? 'bg-gold-400 text-black border-gold-400 shadow-lg' : 'bg-zinc-950 text-gold-600 border-gold-900/20 hover:bg-gold-400/10'
                    }`}
                >
                  <Bookmark className={`h-4 md:h-5 w-4 md:w-5 ${savedJobs.has(job.id) ? 'fill-current' : ''}`} />
                </button>
              )}
              {user?.role !== 'applicant' && (
                <>
                  <button
                    onClick={(e) => handleEdit(e, job)}
                    className="p-2.5 md:p-3 rounded-xl bg-zinc-950 text-gold-600 border border-gold-900/20 hover:border-gold-400 hover:text-gold-400 transition-all"
                  >
                    <Edit2 className="h-4 md:h-5 w-4 md:w-5" />
                  </button>
                  <button
                    onClick={(e) => handleDelete(e, job.id)}
                    className="p-2.5 md:p-3 rounded-xl bg-zinc-950 text-zinc-600 border border-gold-900/20 hover:border-red-500 hover:text-red-500 transition-all"
                  >
                    <Trash2 className="h-4 md:h-5 w-4 md:w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        ))}

        {jobs.length === 0 && (
          <div className="text-center py-20 bg-zinc-900/50 rounded-[2rem] border border-gold-900/10 backdrop-blur-sm">
            <Briefcase className="h-16 w-16 mx-auto mb-6 text-zinc-800 opacity-20" />
            <p className="text-zinc-600 font-black uppercase tracking-[0.2em] text-xs">No jobs found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
