import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, Users, ChevronLeft, ChevronRight, Plus, Filter, Edit2, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';

export default function Rota() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [shifts, setShifts] = useState([
        {
            id: 1,
            role: 'Registered Nurse',
            facility: 'City View Care Home',
            date: 'Monday, June 12',
            time: '08:00 - 20:00',
            applicant: 'Sarah Johnson',
            status: 'confirmed',
        },
        {
            id: 2,
            role: 'Care Assistant',
            facility: 'Sunset Residential',
            date: 'Monday, June 12',
            time: '20:00 - 08:00',
            applicant: 'Michael Chen',
            status: 'confirmed',
        },
        {
            id: 3,
            role: 'Support Worker',
            facility: 'Green Valley Clinic',
            date: 'Tuesday, June 13',
            time: '09:00 - 17:00',
            applicant: 'Pending Assignment',
            status: 'unassigned',
        },
        {
            id: 4,
            role: 'Senior Carer',
            facility: 'City View Care Home',
            date: 'Wednesday, June 14',
            time: '08:00 - 20:00',
            applicant: 'Emma Wilson',
            status: 'confirmed',
        },
    ]);

    const handleAddShift = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newShift = {
            id: shifts.length + 1,
            role: formData.get('role') as string,
            facility: formData.get('facility') as string,
            date: formData.get('date') as string,
            time: formData.get('time') as string,
            applicant: 'Pending Assignment',
            status: 'unassigned' as const,
        };
        setShifts([...shifts, newShift]);
        setIsAddModalOpen(false);
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this shift?')) {
            setShifts(shifts.filter(s => s.id !== id));
        }
    };

    const handleEdit = (shift: any) => {
        alert(`Edit functionality for shift ${shift.id} - In a real app, this would open a pre-filled modal.`);
    };

    return (
        <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-zinc-900/50 p-6 rounded-2xl border border-gold-900/20 backdrop-blur-sm">
                <div>
                    <h1 className="text-2xl md:text-3xl font-black text-gold-400 tracking-tighter uppercase whitespace-nowrap">Applicant Rota</h1>
                    <p className="text-zinc-500 font-bold uppercase tracking-widest text-[9px] md:text-[10px] mt-1">Manage agency shifts</p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
                    <div className="flex items-center bg-zinc-950 rounded-xl border border-gold-900/20 p-1 w-full sm:w-auto justify-between">
                        <button className="p-2 hover:text-gold-400 transition-colors"><ChevronLeft className="h-4 w-4 md:h-5 md:w-5" /></button>
                        <span className="px-2 md:px-4 text-[10px] md:text-xs font-black uppercase tracking-widest text-zinc-300">June 12 - June 18</span>
                        <button className="p-2 hover:text-gold-400 transition-colors"><ChevronRight className="h-4 w-4 md:h-5 md:w-5" /></button>
                    </div>
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="bg-gold-400 text-black px-5 md:px-6 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs tracking-widest hover:bg-gold-300 transition-all flex items-center uppercase shadow-lg w-full sm:w-auto justify-center"
                    >
                        <Plus className="h-4 w-4 mr-2 stroke-[3px]" /> Add Shift
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Filters */}
                <div className="hidden lg:block lg:col-span-1 space-y-6">
                    <div className="bg-zinc-900/50 p-6 rounded-[2rem] border border-gold-900/20 backdrop-blur-sm space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-black text-zinc-100 uppercase tracking-widest flex items-center">
                                <Filter className="h-4 w-4 mr-2 text-gold-400" /> Filters
                            </h3>
                            <button className="text-[10px] font-black text-gold-600 uppercase tracking-widest">Clear</button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Facility</label>
                                <select className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50">
                                    <option>All Facilities</option>
                                    <option>City View Care Home</option>
                                    <option>Sunset Residential</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Role Type</label>
                                <div className="space-y-2">
                                    {['Nurse', 'HCA', 'Support Worker'].map((role) => (
                                        <label key={role} className="flex items-center gap-3 cursor-pointer group">
                                            <div className="w-4 h-4 rounded border border-gold-900/30 bg-zinc-950 group-hover:border-gold-400 transition-colors"></div>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-zinc-200">{role}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Shift List */}
                <div className="lg:col-span-3 space-y-4">
                    {shifts.map((shift) => (
                        <div key={shift.id} className="bg-zinc-900/50 p-5 md:p-6 rounded-[2rem] border border-gold-900/10 backdrop-blur-sm hover:border-gold-400/30 transition-all group overflow-hidden relative">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-start gap-4 md:gap-6">
                                    <div className={`h-12 w-12 md:h-14 md:w-14 rounded-xl md:rounded-2xl flex items-center justify-center font-black text-base md:text-xl shadow-lg shrink-0 ${shift.status === 'unassigned' ? 'bg-zinc-800 text-zinc-500' : 'bg-gold-400 text-black'
                                        }`}>
                                        {shift.role.charAt(0)}
                                    </div>
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-base md:text-lg font-black text-zinc-100 tracking-tight truncate">{shift.role}</h3>
                                            <span className={`text-[7px] md:text-[8px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-full ${shift.status === 'unassigned' ? 'bg-red-500/10 text-red-500' : 'bg-emerald-500/10 text-emerald-500'
                                                }`}>
                                                {shift.status}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap gap-3 md:gap-4 mt-3">
                                            <span className="flex items-center text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                                                <MapPin className="h-3 w-3 mr-1 text-gold-600" /> {shift.facility}
                                            </span>
                                            <span className="flex items-center text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                                                <CalendarIcon className="h-3 w-3 mr-1 text-gold-600" /> {shift.date}
                                            </span>
                                            <span className="flex items-center text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                                                <Clock className="h-3 w-3 mr-1 text-gold-600" /> {shift.time}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 md:border-l border-gold-900/10 pt-4 md:pt-0 md:pl-8">
                                    <div className="text-left md:text-right">
                                        <p className="text-[7px] md:text-[8px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-1">Assigned To</p>
                                        <p className={`text-xs md:text-sm font-black ${shift.status === 'unassigned' ? 'text-zinc-600' : 'text-gold-400'}`}>
                                            {shift.applicant}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleEdit(shift)}
                                            className="h-10 w-10 md:h-11 md:w-11 rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/20 hover:border-gold-400 transition-all text-gold-600"
                                        >
                                            <Edit2 className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(shift.id)}
                                            className="h-10 w-10 md:h-11 md:w-11 rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/20 hover:border-red-500 transition-all text-gold-600 hover:text-red-500"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Progress bar for shift duration (decorative) */}
                            <div className="absolute bottom-0 left-0 h-1 bg-gold-400/20 w-full">
                                <div className="h-full bg-gold-400 w-full opacity-50"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Add Shift Modal */}
            <Modal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Create New Shift"
            >
                <form onSubmit={handleAddShift} className="space-y-4">
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Role Title</label>
                        <input name="role" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. Registered Nurse" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Facility Name</label>
                        <input name="facility" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. City View Care Home" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Date</label>
                        <input name="date" type="date" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Time Slot</label>
                        <input name="time" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. 08:00 - 20:00" />
                    </div>
                    <button type="submit" className="w-full bg-gold-400 text-black py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gold-300 transition-all mt-4">
                        Post Shift
                    </button>
                </form>
            </Modal>
        </div>
    );
}