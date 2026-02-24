import React, { useState } from 'react';
import { Search, Filter, MoreHorizontal, UserPlus, Mail, Phone, ShieldCheck, ChevronRight, Edit2, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Modal from '../components/Modal';

export default function Applicants() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [applicants, setApplicants] = useState([
    { id: '1', name: 'John Doe', role: 'Care Assistant', email: 'john.doe@example.com', status: 'Active', compliance: 'Verified', initial: 'JD' },
    { id: '2', name: 'Sarah Johnson', role: 'Registered Nurse', email: 'sarah.j@example.com', status: 'Active', compliance: 'Verified', initial: 'SJ' },
    { id: '3', name: 'Michael Chen', role: 'Support Worker', email: 'm.chen@example.com', status: 'On Leave', compliance: 'Pending', initial: 'MC' },
    { id: '4', name: 'Emma Wilson', role: 'Senior Carer', email: 'emma.w@example.com', status: 'Active', compliance: 'Verified', initial: 'EW' },
    { id: '5', name: 'Robert Brown', role: 'HCA', email: 'r.brown@example.com', status: 'Inactive', compliance: 'Expired', initial: 'RB' },
  ]);

  const handleAddApplicant = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const newApplicant = {
      id: (applicants.length + 1).toString(),
      name,
      role: formData.get('role') as string,
      email: formData.get('email') as string,
      status: 'Active',
      compliance: 'Pending',
      initial: name.split(' ').map(n => n[0]).join('').toUpperCase(),
    };
    setApplicants([...applicants, newApplicant]);
    setIsAddModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this applicant?')) {
      setApplicants(applicants.filter(a => a.id !== id));
    }
  };

  const handleEdit = (applicant: any) => {
    alert(`Edit functionality for ${applicant.name} - In a real app, this would open a pre-filled modal.`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-zinc-900/50 p-6 rounded-2xl border border-gold-900/20 backdrop-blur-sm">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-gold-400 tracking-tighter uppercase whitespace-nowrap">Applicant Directory</h1>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mt-1">Manage your workforce</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-gold-400 text-black px-4 md:px-6 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs tracking-widest hover:bg-gold-300 transition-all flex items-center uppercase shadow-lg w-fit"
        >
          <UserPlus className="h-4 w-4 mr-2 stroke-[3px]" /> Add Applicant
        </button>
      </div>

      <div className="bg-zinc-900/50 p-4 rounded-2xl border border-gold-900/20 backdrop-blur-sm flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gold-600" />
          <input
            type="text"
            placeholder="Search applicants by name, role or ID..."
            className="w-full pl-12 pr-4 py-3 bg-zinc-950 border border-gold-900/10 rounded-xl text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50"
          />
        </div>
        <button className="px-5 py-3 bg-zinc-950 border border-gold-900/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center hover:border-gold-400/30 transition-all">
          <Filter className="h-4 w-4 mr-2" /> Filter
        </button>
      </div>

      <div className="bg-zinc-900/50 rounded-[2rem] border border-gold-900/10 backdrop-blur-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gold-900/10">
                <th className="px-4 md:px-8 py-4 md:py-5 text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-widest">Member</th>
                <th className="hidden sm:table-cell px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Role</th>
                <th className="px-4 md:px-8 py-5 text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-widest">Status</th>
                <th className="hidden lg:table-cell px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Compliance</th>
                <th className="px-4 md:px-8 py-5 text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold-900/5">
              {applicants.map((member) => (
                <tr key={member.id} className="hover:bg-gold-400/5 transition-colors group">
                  <td className="px-4 md:px-8 py-4 md:py-6">
                    <Link to={`/applicant/${member.id}`} className="flex items-center group/link">
                      <div className="h-8 w-8 md:h-10 md:w-10 rounded-lg md:rounded-xl bg-gold-400 text-black flex items-center justify-center font-black text-[10px] md:text-xs mr-3 md:mr-4 group-hover/link:scale-110 transition-transform shadow-lg shrink-0">
                        {member.initial}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs md:text-sm font-black text-zinc-100 group-hover/link:text-gold-400 transition-colors truncate">{member.name}</p>
                        <p className="text-[8px] md:text-[10px] font-bold text-zinc-500 mt-0.5 truncate hidden sm:block">{member.email}</p>
                        <p className="text-[8px] font-bold text-gold-600 sm:hidden">{member.role}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="hidden sm:table-cell px-8 py-6">
                    <p className="text-sm font-bold text-zinc-300">{member.role}</p>
                  </td>
                  <td className="px-4 md:px-8 py-4 md:py-6">
                    <span className={`text-[7px] md:text-[8px] font-black uppercase tracking-widest px-2 md:px-2.5 py-0.5 md:py-1 rounded-md border ${member.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                      member.status === 'On Leave' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                        'bg-zinc-800 text-zinc-500 border-zinc-700'
                      }`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="hidden lg:table-cell px-8 py-6">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className={`h-4 w-4 ${member.compliance === 'Verified' ? 'text-emerald-500' : member.compliance === 'Pending' ? 'text-amber-500' : 'text-red-500'}`} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{member.compliance}</span>
                    </div>
                  </td>
                  <td className="px-4 md:px-8 py-4 md:py-6 text-right">
                    <div className="flex justify-end gap-1.5 md:gap-2">
                      <button
                        onClick={() => handleEdit(member)}
                        className="h-8 w-8 md:h-10 md:w-10 rounded-lg md:rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 hover:border-gold-400 transition-all"
                      >
                        <Edit2 className="h-3.5 w-3.5 md:h-4 md:w-4 text-gold-600" />
                      </button>
                      <button
                        onClick={() => handleDelete(member.id)}
                        className="h-8 w-8 md:h-10 md:w-10 rounded-lg md:rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 hover:border-red-500 transition-all text-gold-600"
                      >
                        <Trash2 className="h-3.5 w-3.5 md:h-4 md:w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Applicant Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Register New Applicant"
      >
        <form onSubmit={handleAddApplicant} className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Full Name</label>
            <input name="name" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. John Doe" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Job Role</label>
            <input name="role" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. Registered Nurse" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Email Address</label>
            <input name="email" type="email" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="john.doe@example.com" />
          </div>
          <button type="submit" className="w-full bg-gold-400 text-black py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gold-300 transition-all mt-4">
            Initialize Onboarding
          </button>
        </form>
      </Modal>
    </div>
  );
}

