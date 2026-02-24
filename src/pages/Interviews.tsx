import React, { useState } from 'react';
import {
    Calendar,
    Clock,
    User,
    Video,
    MapPin,
    MoreVertical,
    CheckCircle2,
    AlertCircle,
    Plus,
    ChevronRight,
    Edit2,
    Trash2
} from 'lucide-react';
import Modal from '../components/Modal';

export default function Interviews() {
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
    const [interviews, setInterviews] = useState([
        {
            id: 1,
            candidate: 'John Doe',
            role: 'Nurse Practitioner',
            type: 'Video Call',
            date: 'Today, Oct 24',
            time: '14:30',
            status: 'Upcoming',
            interviewer: 'Admin'
        },
        {
            id: 2,
            candidate: 'Jane Smith',
            role: 'HCA',
            type: 'In-Person',
            date: 'Tomorrow, Oct 25',
            time: '11:00',
            status: 'Confirmed',
            interviewer: 'Recruitment Lead'
        },
        {
            id: 3,
            candidate: 'Robert Brown',
            role: 'Senior Carer',
            type: 'Video Call',
            date: 'Fri, Oct 26',
            time: '09:00',
            status: 'Pending',
            interviewer: 'Admin'
        }
    ]);

    const handleScheduleInterview = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newInterview = {
            id: interviews.length + 1,
            candidate: formData.get('candidate') as string,
            role: formData.get('role') as string,
            type: formData.get('type') as string,
            date: formData.get('date') as string,
            time: formData.get('time') as string,
            status: 'Pending',
            interviewer: 'Admin'
        };
        setInterviews([...interviews, newInterview]);
        setIsScheduleModalOpen(false);
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to cancel this interview?')) {
            setInterviews(interviews.filter(i => i.id !== id));
        }
    };

    const handleEdit = (interview: any) => {
        alert(`Edit functionality for ${interview.candidate}'s interview - In a real app, this would open a pre-filled modal.`);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-zinc-900/50 p-6 rounded-2xl border border-gold-900/20 backdrop-blur-sm">
                <div>
                    <h1 className="text-3xl font-black text-gold-400 tracking-tighter uppercase">Interviews</h1>
                    <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mt-1">Manage recruitment & candidate screening</p>
                </div>
                <button
                    onClick={() => setIsScheduleModalOpen(true)}
                    className="bg-gold-400 text-black px-6 py-3 rounded-xl font-black text-xs tracking-widest hover:bg-gold-300 transition-all flex items-center uppercase shadow-lg"
                >
                    <Plus className="h-4 w-4 mr-2 stroke-[3px]" /> Schedule Interview
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-black text-zinc-100 uppercase tracking-tighter flex items-center px-2">
                        <Calendar className="h-5 w-5 mr-3 text-gold-400" />
                        Upcoming Interviews
                    </h2>

                    <div className="space-y-4">
                        {interviews.map((interview) => (
                            <div key={interview.id} className="bg-zinc-900/50 p-6 rounded-[2rem] border border-gold-900/10 backdrop-blur-sm hover:border-gold-400/30 transition-all group relative overflow-hidden">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                                    <div className="flex items-start gap-6">
                                        <div className="h-14 w-14 rounded-2xl bg-zinc-950 flex flex-col items-center justify-center border border-gold-900/10 group-hover:border-gold-400/30 transition-all shrink-0">
                                            <span className="text-[10px] font-black text-gold-600 uppercase mb-0.5">{interview.date.includes(',') ? interview.date.split(',')[0] : 'TBD'}</span>
                                            <span className="text-lg font-black text-zinc-100">{interview.date.includes(',') ? interview.date.split(',')[1].trim().split(' ')[1] : interview.date.split('-').pop()}</span>
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3">
                                                <h3 className="text-lg font-black text-zinc-100 tracking-tight">{interview.candidate}</h3>
                                                <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${interview.status === 'Upcoming' || interview.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-gold-400/10 text-gold-400'
                                                    }`}>
                                                    {interview.status}
                                                </span>
                                            </div>
                                            <p className="text-gold-600 font-bold uppercase tracking-widest text-[10px] mt-1">{interview.role}</p>

                                            <div className="flex flex-wrap gap-4 mt-4">
                                                <span className="flex items-center text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                                                    <Clock className="h-3 w-3 mr-1.5 text-gold-600" /> {interview.time}
                                                </span>
                                                <span className="flex items-center text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                                                    {interview.type === 'Video Call' ? <Video className="h-3 w-3 mr-1.5 text-gold-600" /> : <MapPin className="h-3 w-3 mr-1.5 text-gold-600" />}
                                                    {interview.type}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 md:gap-4">
                                        <div className="text-right hidden md:block mr-2">
                                            <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest mb-1">Interviewer</p>
                                            <p className="text-xs font-bold text-zinc-300">{interview.interviewer}</p>
                                        </div>
                                        <button
                                            onClick={() => handleEdit(interview)}
                                            className="h-10 w-10 rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 hover:border-gold-400 transition-all text-gold-600"
                                        >
                                            <Edit2 className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(interview.id)}
                                            className="h-10 w-10 rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 hover:border-red-500 transition-all text-gold-600 hover:text-red-500"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                                {/* Background decorative element */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 blur-3xl rounded-full pointer-events-none"></div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <h2 className="text-xl font-black text-zinc-100 uppercase tracking-tighter flex items-center px-2">
                        Insights
                    </h2>
                    <div className="bg-zinc-900/50 p-8 rounded-[2rem] border border-gold-900/20 backdrop-blur-sm space-y-8">
                        <div>
                            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Interviews This Week</p>
                            <h3 className="text-4xl font-black text-zinc-100">12</h3>
                            <div className="w-full h-1.5 bg-zinc-950 rounded-full mt-4 overflow-hidden">
                                <div className="w-3/4 h-full bg-gold-400"></div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gold-900/10">
                            <div>
                                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Pass Rate</p>
                                <p className="text-xl font-black text-emerald-400">68%</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Avg. Time</p>
                                <p className="text-xl font-black text-zinc-100">45m</p>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-gold-400/5 border border-gold-400/20">
                            <div className="flex items-center gap-3 mb-2">
                                <AlertCircle className="h-4 w-4 text-gold-400" />
                                <span className="text-[10px] font-black text-gold-400 uppercase tracking-widest">Recruitment Tip</span>
                            </div>
                            <p className="text-[10px] font-bold text-zinc-400 leading-relaxed uppercase tracking-wider">
                                Video calls have a 25% faster turnaround time than in-person interviews this month.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Schedule Interview Modal */}
            <Modal
                isOpen={isScheduleModalOpen}
                onClose={() => setIsScheduleModalOpen(false)}
                title="Schedule Screening"
            >
                <form onSubmit={handleScheduleInterview} className="space-y-4">
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Candidate Name</label>
                        <input name="candidate" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. Alice Cooper" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Role</label>
                        <input name="role" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. Registered Nurse" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Date</label>
                            <input name="date" type="date" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Time</label>
                            <input name="time" type="time" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Interview Type</label>
                        <select name="type" className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50 uppercase tracking-widest">
                            <option value="Video Call">Video Call</option>
                            <option value="In-Person">In-Person</option>
                            <option value="Technical Test">Technical Test</option>
                        </select>
                    </div>
                    <button type="submit" className="w-full bg-gold-400 text-black py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gold-300 transition-all mt-4">
                        Initialize Session
                    </button>
                </form>
            </Modal>
        </div>
    );
}