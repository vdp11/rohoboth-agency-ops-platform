import React, { useState, useEffect } from 'react';
import { apiRequest } from '../lib/api';
import { FileText, ChevronRight, Plus, Edit2, Trash2, Search } from 'lucide-react';
import Modal from '../components/Modal';

export default function Policies() {
  const [policies, setPolicies] = useState<any[]>([
    { id: 1, title: 'Health & Safety Protocol', content: 'Comprehensive guidelines for workplace safety and emergency procedures...', created_at: new Date().toISOString() },
    { id: 2, title: 'Employee Code of Conduct', content: 'Professional standards and behavior expectations for all applicants...', created_at: new Date().toISOString() },
    { id: 3, title: 'Compliance & GDPR', content: 'Data protection policies and regulatory compliance requirements...', created_at: new Date().toISOString() }
  ]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    // apiRequest('/policies').then(setPolicies).catch(console.error); // Disabled for demo
  }, []);

  const handleAddPolicy = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newPolicy = {
      id: policies.length + 1,
      title: formData.get('title') as string,
      content: formData.get('content') as string,
      created_at: new Date().toISOString()
    };
    setPolicies([newPolicy, ...policies]);
    setIsAddModalOpen(false);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to remove this policy?')) {
      setPolicies(policies.filter(p => p.id !== id));
    }
  };

  const handleEdit = (policy: any) => {
    alert(`Edit functionality for ${policy.title} - In a real app, this would open a pre-filled modal.`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-zinc-900/50 p-6 rounded-2xl border border-gold-900/20 backdrop-blur-sm">
        <div>
          <h1 className="text-3xl font-black text-gold-400 tracking-tighter uppercase">Policies & Governance</h1>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mt-1">Regulatory compliance & documentation</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-gold-400 text-black px-6 py-3 rounded-xl font-black text-xs tracking-widest hover:bg-gold-300 transition-all flex items-center uppercase shadow-lg"
        >
          <Plus className="h-4 w-4 mr-2 stroke-[3px]" /> Upload Policy
        </button>
      </div>

      <div className="relative group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600 group-focus-within:text-gold-400 transition-colors" />
        <input
          type="text"
          placeholder="SEARCH DOCUMENTATION..."
          className="w-full bg-zinc-900/50 border border-gold-900/10 rounded-2xl py-5 pl-14 pr-6 text-[10px] font-black tracking-[0.2em] outline-none focus:ring-1 focus:ring-gold-400/50 transition-all text-zinc-400"
        />
      </div>

      <div className="grid gap-6">
        {policies.map((policy) => (
          <div key={policy.id} className="bg-zinc-900/50 p-6 md:p-8 rounded-[2rem] border border-gold-900/10 backdrop-blur-sm hover:border-gold-400/30 transition-all group relative overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between gap-6 relative z-10">
              <div className="flex items-start gap-6">
                <div className="h-14 w-14 rounded-2xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 group-hover:border-gold-400/30 transition-all shrink-0">
                  <FileText className="h-7 w-7 text-gold-600" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-zinc-100 uppercase tracking-tight">{policy.title}</h3>
                  <p className="text-zinc-500 text-xs mt-2 line-clamp-2 leading-relaxed font-medium">{policy.content}</p>
                  <p className="text-[9px] font-black text-gold-600 uppercase tracking-[0.2em] mt-4">Revision: {new Date(policy.created_at).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleEdit(policy)}
                  className="h-11 w-11 rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 hover:border-gold-400 transition-all text-gold-600"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(policy.id)}
                  className="h-11 w-11 rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 hover:border-red-500 transition-all text-gold-600 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button className="h-11 w-11 rounded-xl bg-gold-400 text-black flex items-center justify-center hover:bg-gold-300 transition-all shadow-lg ml-2">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-gold-400/5 blur-3xl rounded-full -mr-24 -mt-24 pointer-events-none group-hover:bg-gold-400/10 transition-all"></div>
          </div>
        ))}

        {policies.length === 0 && (
          <div className="text-center py-24 bg-zinc-900/50 rounded-[3rem] border border-gold-900/10 backdrop-blur-sm">
            <FileText className="h-16 w-16 mx-auto mb-6 text-zinc-800 opacity-20" />
            <p className="text-zinc-500 font-black uppercase tracking-[0.2em] text-xs">No active policies found.</p>
          </div>
        )}
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Document"
      >
        <form onSubmit={handleAddPolicy} className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Policy Title</label>
            <input name="title" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. Remote Work Policy" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Brief Content</label>
            <textarea name="content" required rows={4} className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50 resize-none" placeholder="Enter summary of the policy..."></textarea>
          </div>
          <button type="submit" className="w-full bg-gold-400 text-black py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gold-300 transition-all mt-4">
            Publish Document
          </button>
        </form>
      </Modal>
    </div>
  );
}
