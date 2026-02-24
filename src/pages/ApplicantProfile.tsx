import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    User,
    Mail,
    Phone,
    MapPin,
    ShieldCheck,
    FileText,
    Calendar,
    Clock,
    ChevronLeft,
    Award,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';

export default function ApplicantProfile() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Mock data for an applicant
    const applicant = {
        id: id,
        name: 'Sarah Johnson',
        role: 'Registered General Nurse',
        email: 'sarah.j@rohoboth.com',
        phone: '+44 7700 900000',
        location: 'Manchester, UK',
        status: 'Active',
        compliance: '95%',
        joinedDate: 'Jan 2024',
        rating: 4.9,
        documents: [
            { name: 'DBS Certificate', status: 'Verified', date: '2023-12-15' },
            { name: 'NMC Pin Verification', status: 'Verified', date: '2024-01-10' },
            { name: 'Right to Work', status: 'Expiring Soon', date: '2024-06-20' },
            { name: 'Training: Basic Life Support', status: 'Verified', date: '2024-02-01' },
        ],
        upcomingShifts: [
            { facility: 'City View Care Home', date: 'June 12', time: '08:00 - 20:00' },
            { facility: 'Green Valley Clinic', date: 'June 15', time: '20:00 - 08:00' },
        ]
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-gold-600 hover:text-gold-400 font-black uppercase tracking-widest text-[10px] transition-colors"
            >
                <ChevronLeft className="h-4 w-4 mr-2" /> Back to Applicants
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Card */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-zinc-900/50 p-6 md:p-8 rounded-[2rem] border border-gold-900/20 backdrop-blur-sm relative overflow-hidden">
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="h-24 w-24 md:h-32 md:w-32 rounded-3xl bg-gold-400 p-1 mb-6">
                                <div className="h-full w-full rounded-[1.25rem] bg-zinc-950 flex items-center justify-center">
                                    <User className="h-12 w-12 md:h-16 md:w-16 text-gold-400" />
                                </div>
                            </div>
                            <h1 className="text-xl md:text-2xl font-black text-zinc-100 uppercase tracking-tight">{applicant.name}</h1>
                            <p className="text-gold-400 font-bold uppercase tracking-widest text-[8px] md:text-[10px] mt-2 bg-gold-400/10 px-3 py-1 rounded-full border border-gold-400/20">
                                {applicant.role}
                            </p>

                            <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full mt-8 text-center">
                                <div className="bg-zinc-950/50 p-3 sm:p-4 rounded-2xl border border-gold-900/10">
                                    <p className="text-[7px] sm:text-[8px] font-black text-zinc-500 uppercase tracking-widest mb-1">Compliance</p>
                                    <p className="text-base sm:text-lg md:text-xl font-black text-emerald-400">{applicant.compliance}</p>
                                </div>
                                <div className="bg-zinc-950/50 p-3 sm:p-4 rounded-2xl border border-gold-900/10">
                                    <p className="text-[7px] sm:text-[8px] font-black text-zinc-500 uppercase tracking-widest mb-1">Rating</p>
                                    <p className="text-base sm:text-lg md:text-xl font-black text-gold-400">{applicant.rating}</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8 pt-8 border-t border-gold-900/10 space-y-4">
                            <div className="flex items-center text-zinc-400 gap-4">
                                <div className="h-8 w-8 rounded-lg bg-zinc-950 flex items-center justify-center border border-gold-900/10">
                                    <Mail className="h-4 w-4 text-gold-600" />
                                </div>
                                <span className="text-xs font-bold">{applicant.email}</span>
                            </div>
                            <div className="flex items-center text-zinc-400 gap-4">
                                <div className="h-8 w-8 rounded-lg bg-zinc-950 flex items-center justify-center border border-gold-900/10">
                                    <Phone className="h-4 w-4 text-gold-600" />
                                </div>
                                <span className="text-xs font-bold">{applicant.phone}</span>
                            </div>
                            <div className="flex items-center text-zinc-400 gap-4">
                                <div className="h-8 w-8 rounded-lg bg-zinc-950 flex items-center justify-center border border-gold-900/10">
                                    <MapPin className="h-4 w-4 text-gold-600" />
                                </div>
                                <span className="text-xs font-bold">{applicant.location}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Tabs */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Documents Section */}
                    <section className="space-y-6">
                        <h2 className="text-xl font-black text-zinc-100 uppercase tracking-tighter flex items-center">
                            <ShieldCheck className="h-5 w-5 mr-3 text-gold-400" />
                            Compliance & Documents
                        </h2>
                        <div className="grid gap-4">
                            {applicant.documents.map((doc, i) => (
                                <div key={i} className="bg-zinc-900/50 p-5 rounded-2xl border border-gold-900/10 backdrop-blur-sm flex items-center justify-between group hover:border-gold-400/20 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/10">
                                            <FileText className="h-5 w-5 text-gold-600" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-zinc-100">{doc.name}</h4>
                                            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-0.5">Verified on {doc.date}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${doc.status === 'Verified' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                                            }`}>
                                            {doc.status}
                                        </span>
                                        <button className="text-gold-600 hover:text-gold-400 p-2">
                                            <Award className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Schedule Section */}
                    <section className="space-y-6">
                        <h2 className="text-xl font-black text-zinc-100 uppercase tracking-tighter flex items-center">
                            <Clock className="h-5 w-5 mr-3 text-gold-400" />
                            Upcoming Schedule
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {applicant.upcomingShifts.map((shift, i) => (
                                <div key={i} className="bg-zinc-900/50 p-6 rounded-3xl border border-gold-900/10 backdrop-blur-sm relative overflow-hidden group">
                                    <div className="relative z-10">
                                        <p className="text-[10px] font-black text-gold-400 uppercase tracking-widest mb-3">{shift.date}</p>
                                        <h4 className="text-sm font-bold text-zinc-100 mb-1">{shift.facility}</h4>
                                        <p className="text-xs text-zinc-400">{shift.time}</p>
                                    </div>
                                    <Calendar className="absolute right-[-10px] bottom-[-10px] h-20 w-20 text-gold-400/5 group-hover:scale-110 transition-transform" />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}