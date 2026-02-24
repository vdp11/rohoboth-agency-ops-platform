import React, { useState } from 'react';
import {
    Users,
    Search,
    Filter,
    Star,
    MessageSquare,
    UserPlus,
    User,
    Briefcase,
    MapPin,
    ChevronRight,
    TrendingUp,
    Tags,
    Edit2,
    Trash2,
    X
} from 'lucide-react';
import Modal from '../components/Modal';

export default function TalentPool() {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isHireModalOpen, setIsHireModalOpen] = useState(false);
    const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
    const [candidates, setCandidates] = useState([
        { id: 1, name: 'Alice Walker', role: 'Critical Care Nurse', experience: '8 years', location: 'London', rating: 5, skills: ['Night Shift', 'ICU', 'Immediate Start'], status: 'Available' },
        { id: 2, name: 'David Smith', role: 'Support Worker', experience: '4 years', location: 'Liverpool', rating: 4.8, skills: ['DBS Clear', 'Mental Health'], status: 'Searching' },
        { id: 3, name: 'Elena Rodriguez', role: 'Senior Carer', experience: '12 years', location: 'Manchester', rating: 4.9, skills: ['Team Lead', 'Training'], status: 'Available' },
        { id: 4, name: 'Sam Wilson', role: 'HCA', experience: '2 years', location: 'Birmingham', rating: 4.5, skills: ['Student Nurse', 'Weekend Only'], status: 'Interviewing' },
    ]);

    const handleAddCandidate = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newCandidate = {
            id: candidates.length + 1,
            name: formData.get('name') as string,
            role: formData.get('role') as string,
            location: formData.get('location') as string,
            skills: (formData.get('skills') as string).split(',').map(s => s.trim()),
            rating: 5.0,
            experience: 'New',
            status: 'Available'
        };
        setCandidates([...candidates, newCandidate]);
        setIsAddModalOpen(false);
    };

    const handleHire = (candidate: any) => {
        setSelectedCandidate(candidate);
        setIsHireModalOpen(true);
    };

    const handleEdit = (candidate: any) => {
        alert(`Edit functionality for ${candidate.name} - In a real app, this would open a pre-filled modal.`);
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to remove this candidate?')) {
            setCandidates(candidates.filter(c => c.id !== id));
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-zinc-900/50 p-6 rounded-2xl border border-gold-900/20 backdrop-blur-sm">
                <div>
                    <h1 className="text-2xl md:text-3xl font-black text-gold-400 tracking-tighter uppercase whitespace-nowrap">Talent Pool</h1>
                    <p className="text-zinc-500 font-bold uppercase tracking-widest text-[9px] md:text-[10px] mt-1">Discover elite healthcare professionals</p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="bg-gold-400 text-black px-4 md:px-6 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs tracking-widest hover:bg-gold-300 transition-all flex items-center uppercase shadow-lg"
                    >
                        <UserPlus className="h-4 w-4 mr-2" /> Add Candidate
                    </button>
                </div>
            </div>

            {/* Modern Search & Dynamic Filter */}
            <div className="bg-zinc-900/50 p-6 rounded-[2rem] border border-gold-900/20 backdrop-blur-sm space-y-6">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gold-600" />
                        <input
                            type="text"
                            placeholder="Search talent by skills, name, or role..."
                            className="w-full pl-14 pr-6 py-5 bg-zinc-950 border border-gold-900/10 rounded-2xl text-zinc-100 focus:ring-2 focus:ring-gold-400/50 outline-none transition-all font-bold text-sm"
                        />
                    </div>
                    <button className="px-8 bg-zinc-950 border border-gold-900/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 hover:border-gold-400/30 transition-all flex items-center justify-center">
                        <Filter className="h-4 w-4 mr-3 text-gold-600" /> Refine Search
                    </button>
                </div>

                <div className="flex flex-wrap gap-3">
                    {['Nurses', 'HCAs', 'Support Workers', 'Emergency', 'Night Shift', 'Weekend'].map((tag) => (
                        <button key={tag} className="px-4 py-2 rounded-xl bg-zinc-950/50 border border-gold-900/5 text-[8px] font-black uppercase tracking-widest text-zinc-500 hover:text-gold-400 hover:border-gold-400/30 transition-all">
                            {tag}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {candidates.map((candidate) => (
                    <div key={candidate.id} className="bg-zinc-900/50 p-6 md:p-8 rounded-[2.5rem] border border-gold-900/10 backdrop-blur-sm hover:border-gold-400/30 transition-all group relative overflow-hidden">
                        <div className="flex items-start justify-between relative z-10">
                            <div className="flex items-center gap-4 md:gap-5">
                                <div className="h-14 w-14 md:h-16 md:w-16 rounded-2xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 group-hover:border-gold-400/30 transition-all">
                                    <User className="h-7 w-7 md:h-8 md:w-8 text-gold-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg md:text-xl font-black text-zinc-100 group-hover:text-gold-400 transition-colors uppercase tracking-tight">{candidate.name}</h3>
                                    <p className="text-gold-600 font-bold uppercase tracking-widest text-[8px] md:text-[10px] mt-1">{candidate.role}</p>
                                </div>
                            </div>
                            <div className="flex items-center bg-gold-400/5 px-2 md:px-3 py-1 md:py-1.5 rounded-lg border border-gold-400/10">
                                <Star className="h-3 w-3 text-gold-400 fill-gold-400 mr-1.5" />
                                <span className="text-[10px] font-black text-gold-400">{candidate.rating}</span>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-6 relative z-10">
                            {candidate.skills.map((skill, i) => (
                                <span key={i} className="text-[7px] md:text-[8px] font-black uppercase tracking-widest px-2 md:px-2.5 py-1 rounded-md bg-zinc-950 text-zinc-400 border border-gold-900/5 hover:border-gold-400/20 transition-all">
                                    {skill}
                                </span>
                            ))}
                        </div>

                        <div className="mt-8 flex items-center justify-between relative z-10">
                            <div className="flex gap-2">
                                <button className="h-11 w-11 rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 hover:border-gold-400/40 transition-all">
                                    <MessageSquare className="h-4 w-4 text-gold-600" />
                                </button>
                                <button
                                    onClick={() => handleHire(candidate)}
                                    className="bg-gold-400 text-black px-5 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-gold-300 transition-all flex items-center shadow-lg"
                                >
                                    Hire Now
                                </button>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleEdit(candidate)}
                                    className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-gold-400 transition-colors"
                                >
                                    <Edit2 className="h-4 w-4" />
                                </button>
                                <button
                                    onClick={() => handleDelete(candidate.id)}
                                    className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-500 hover:text-red-500 transition-colors"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        </div>

                        {/* Background pattern */}
                        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-48 h-48 bg-gold-400/[0.02] blur-3xl rounded-full pointer-events-none"></div>
                    </div>
                ))}
            </div>

            {/* Add Candidate Modal */}
            <Modal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Add New Candidate"
            >
                <form onSubmit={handleAddCandidate} className="space-y-4">
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Full Name</label>
                        <input name="name" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. John Doe" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Role</label>
                        <input name="role" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. Critical Care Nurse" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Location</label>
                        <input name="location" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. London" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Skills (comma separated)</label>
                        <input name="skills" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. ICU, Night Shift" />
                    </div>
                    <button type="submit" className="w-full bg-gold-400 text-black py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gold-300 transition-all mt-4">
                        Register Candidate
                    </button>
                </form>
            </Modal>

            {/* Hire Modal */}
            <Modal
                isOpen={isHireModalOpen}
                onClose={() => setIsHireModalOpen(false)}
                title="Process Hiring"
            >
                {selectedCandidate && (
                    <div className="space-y-4 text-center">
                        <div className="h-20 w-20 rounded-2xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 mx-auto">
                            <User className="h-10 w-10 text-gold-400" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-white uppercase">{selectedCandidate.name}</h3>
                            <p className="text-gold-600 font-bold uppercase tracking-widest text-xs">{selectedCandidate.role}</p>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded-2xl border border-gold-900/5 text-left">
                            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Selected Engagement</p>
                            <div className="flex justify-between items-center bg-zinc-900 p-3 rounded-lg border border-gold-900/20">
                                <span className="text-xs font-bold text-zinc-200">Full-time Contract</span>
                                <span className="text-xs font-black text-gold-400">£45k - £55k / yr</span>
                            </div>
                        </div>
                        <button
                            onClick={() => {
                                alert(`Hire request sent for ${selectedCandidate.name}`);
                                setIsHireModalOpen(false);
                            }}
                            className="w-full bg-gold-400 text-black py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gold-300 transition-all mt-4"
                        >
                            Confirm Hire
                        </button>
                    </div>
                )}
            </Modal>
        </div>
    );
}