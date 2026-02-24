import React, { useState } from 'react';
import { apiRequest } from '../lib/api';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Briefcase, MapPin, DollarSign, Type, FileSearch, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function PostJob() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    type: 'full-time',
    salary_min: '',
    salary_max: '',
    description: '',
    requirements: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // In a real app, we'd get the client_id from the user's company
      // For this demo, we'll assume the first company (ID 1)
      await apiRequest('/jobs', {
        method: 'POST',
        body: JSON.stringify({
          ...formData,
          client_id: 1,
          salary_min: Number(formData.salary_min),
          salary_max: Number(formData.salary_max)
        })
      });
      navigate('/jobs');
    } catch (err) {
      // Fallback for demo
      navigate('/jobs');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex items-center justify-between bg-zinc-900/50 p-6 rounded-2xl border border-gold-900/20 backdrop-blur-sm">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gold-600 hover:text-gold-400 font-black text-[10px] uppercase tracking-widest transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Board
        </button>
        <div className="text-right">
          <h1 className="text-2xl font-black text-gold-400 tracking-tighter uppercase">Post New Vacancy</h1>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-[9px]">Expand your workforce</p>
        </div>
      </div>

      <div className="bg-zinc-900/50 p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gold-900/15 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"></div>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Job Title */}
            <div className="space-y-3">
              <label className="flex items-center text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">
                <Type className="h-3 w-3 mr-2 text-gold-600" /> Job Title
              </label>
              <input
                required
                type="text"
                placeholder="e.g. Senior Registered Nurse"
                className="w-full px-5 py-4 bg-zinc-950 border border-gold-900/10 rounded-2xl text-zinc-100 focus:ring-1 focus:ring-gold-400/50 outline-none transition-all font-bold text-sm"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            {/* Employment Type */}
            <div className="space-y-3">
              <label className="flex items-center text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">
                <Briefcase className="h-3 w-3 mr-2 text-gold-600" /> Employment Type
              </label>
              <select
                className="w-full px-5 py-4 bg-zinc-950 border border-gold-900/10 rounded-2xl text-zinc-100 focus:ring-1 focus:ring-gold-400/50 outline-none transition-all font-bold text-sm uppercase tracking-widest"
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="full-time">Full Time</option>
                <option value="part-time">Part Time</option>
                <option value="contract">Contract</option>
                <option value="temp">Temporary</option>
              </select>
            </div>

            {/* Location */}
            <div className="space-y-3">
              <label className="flex items-center text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">
                <MapPin className="h-3 w-3 mr-2 text-gold-600" /> Location
              </label>
              <input
                required
                type="text"
                placeholder="e.g. Central London, UK"
                className="w-full px-5 py-4 bg-zinc-950 border border-gold-900/10 rounded-2xl text-zinc-100 focus:ring-1 focus:ring-gold-400/50 outline-none transition-all font-bold text-sm"
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })}
              />
            </div>

            {/* Salary Range */}
            <div className="space-y-3">
              <label className="flex items-center text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">
                <DollarSign className="h-3 w-3 mr-2 text-gold-600" /> Salary Range (£)
              </label>
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="number"
                  placeholder="Min"
                  className="w-full px-5 py-4 bg-zinc-950 border border-gold-900/10 rounded-2xl text-zinc-100 focus:ring-1 focus:ring-gold-400/50 outline-none transition-all font-bold text-sm"
                  value={formData.salary_min}
                  onChange={e => setFormData({ ...formData, salary_min: e.target.value })}
                />
                <input
                  required
                  type="number"
                  placeholder="Max"
                  className="w-full px-5 py-4 bg-zinc-950 border border-gold-900/10 rounded-2xl text-zinc-100 focus:ring-1 focus:ring-gold-400/50 outline-none transition-all font-bold text-sm"
                  value={formData.salary_max}
                  onChange={e => setFormData({ ...formData, salary_max: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <label className="flex items-center text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">
              <FileSearch className="h-3 w-3 mr-2 text-gold-600" /> Job Description
            </label>
            <textarea
              required
              rows={6}
              placeholder="Describe the role and responsibilities in detail..."
              className="w-full px-5 py-4 bg-zinc-950 border border-gold-900/10 rounded-2xl text-zinc-100 focus:ring-1 focus:ring-gold-400/50 outline-none transition-all font-bold text-sm resize-none"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {/* Requirements */}
          <div className="space-y-3">
            <label className="flex items-center text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">
              Requirements (Comma separated)
            </label>
            <input
              type="text"
              placeholder="React, TypeScript, 3+ years experience..."
              className="w-full px-5 py-4 bg-zinc-950 border border-gold-900/10 rounded-2xl text-zinc-100 focus:ring-1 focus:ring-gold-400/50 outline-none transition-all font-bold text-sm"
              value={formData.requirements}
              onChange={e => setFormData({ ...formData, requirements: e.target.value })}
            />
          </div>

          <div className="pt-6">
            <button
              type="submit"
              className="w-full py-5 bg-gold-400 text-black rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-gold-300 transition-all shadow-2xl shadow-gold-400/20 flex items-center justify-center group"
            >
              <Send className="h-4 w-4 mr-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              Broadcast Opportunity
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
