import React from 'react';
import {
    Users,
    Briefcase,
    Calendar,
    FileText,
    TrendingUp,
    Clock,
    ChevronRight,
    UserCheck,
    AlertCircle,
    Bell,
    ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
    const { user } = useAuth();

    const stats = [
        { label: 'Active Jobs', value: '12', icon: Briefcase, color: 'text-gold-400' },
        { label: 'Total Applicants', value: '48', icon: Users, color: 'text-blue-400' },
        { label: 'Pending Shifts', value: '8', icon: Calendar, color: 'text-amber-400' },
        { label: 'Interviews Today', value: '4', icon: Calendar, color: 'text-purple-400' },
    ];

    const recentActivity = [
        { id: 1, type: 'hiring', title: 'New application for Nurse Practitioner', time: '2 hours ago', icon: UserCheck },
        { id: 2, type: 'update', title: 'New application received for Senior Nurse', time: '5 hours ago', icon: Bell },
        { id: 3, type: 'success', title: 'Timesheet approved for City View Care Home', time: '1 day ago', icon: ShieldCheck },
        { id: 4, type: 'alert', title: 'Upcoming shift reminder: General Applicant', time: 'Yesterday', icon: AlertCircle },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Welcome Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-zinc-900/50 p-6 sm:p-8 rounded-[2rem] border border-gold-900/20 backdrop-blur-sm relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-100 tracking-tighter uppercase mb-2">
                        Welcome back, <span className="text-gold-400">{user?.name || 'Admin'}</span>
                    </h1>
                    <p className="text-zinc-500 font-bold uppercase tracking-widest text-[9px] sm:text-[10px] md:text-xs">
                        Here's what's happening at Rohoboth Agency today.
                    </p>
                </div>
                <div className="flex flex-row md:flex-row gap-3 sm:gap-4 relative z-10">
                    <Link to="/jobs/new" className="flex-1 md:flex-none text-center bg-gold-400 text-black px-4 sm:px-6 py-3.5 rounded-xl font-black text-[10px] sm:text-xs tracking-widest hover:bg-gold-300 active:scale-95 transition-all shadow-lg uppercase">
                        Create Job
                    </Link>
                    <Link to="/rota" className="flex-1 md:flex-none text-center bg-zinc-950 text-gold-400 border border-gold-900/30 px-4 sm:px-6 py-3.5 rounded-xl font-black text-[10px] sm:text-xs tracking-widest hover:bg-gold-400/10 active:scale-95 transition-all uppercase">
                        View Rota
                    </Link>
                </div>
                {/* Decorative element */}
                <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-gold-400/5 blur-[120px] rounded-full pointer-events-none"></div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-zinc-900/50 p-5 sm:p-6 rounded-[2rem] border border-gold-900/10 backdrop-blur-sm hover:border-gold-400/20 transition-all group">
                        <div className={`p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-zinc-950 w-fit mb-4 border border-gold-900/10 group-hover:scale-110 transition-transform`}>
                            <stat.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${stat.color}`} />
                        </div>
                        <p className="text-zinc-500 font-black uppercase tracking-widest text-[8px] sm:text-[10px] whitespace-nowrap">{stat.label}</p>
                        <h3 className="text-2xl sm:text-3xl font-black text-zinc-100 mt-1">{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="text-xl font-black text-zinc-100 uppercase tracking-tighter flex items-center">
                            <TrendingUp className="h-5 w-5 mr-3 text-gold-400" />
                            Recent Activity
                        </h2>
                        <button className="text-[10px] font-black text-gold-400 uppercase tracking-widest hover:text-gold-300 transition-colors">
                            View All
                        </button>
                    </div>

                    <div className="space-y-4">
                        {recentActivity.map((activity) => (
                            <div key={activity.id} className="bg-zinc-900/50 p-6 rounded-[1.5rem] border border-gold-900/10 backdrop-blur-sm flex items-center gap-6 hover:bg-zinc-900/80 transition-all group">
                                <div className="h-12 w-12 rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 group-hover:border-gold-400/30 transition-all">
                                    <activity.icon className="h-5 w-5 text-gold-600" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-bold text-zinc-100">{activity.title}</h4>
                                    <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-1">
                                        <Clock className="h-3 w-3 inline mr-1 opacity-50" /> {activity.time}
                                    </p>
                                </div>
                                <ChevronRight className="h-5 w-5 text-zinc-800 group-hover:text-gold-400 transition-all" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Links / Tasks */}
                <div className="space-y-6">
                    <h2 className="text-xl font-black text-zinc-100 uppercase tracking-tighter px-2">
                        Actions
                    </h2>
                    <div className="bg-zinc-900/50 p-6 rounded-[2rem] border border-gold-900/20 backdrop-blur-sm space-y-4">
                        <Link to="/applicants" className="flex items-center p-4 rounded-2xl bg-zinc-950 border border-gold-900/10 hover:border-gold-400/30 transition-all group">
                            <div className="p-2.5 rounded-xl bg-gold-400/10 text-gold-400 mr-4 group-hover:bg-gold-400 group-hover:text-black transition-all">
                                <Users className="h-5 w-5" />
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest text-zinc-300 group-hover:text-gold-400">Manage Applicants</span>
                            <ChevronRight className="h-4 w-4 ml-auto text-zinc-600 group-hover:text-gold-400 transition-colors" />
                        </Link>
                        <Link to="/invoices" className="flex items-center p-4 rounded-2xl bg-zinc-950 border border-gold-900/10 hover:border-gold-400/30 transition-all group">
                            <div className="w-10 h-10 rounded-xl bg-gold-400/10 flex items-center justify-center mr-4">
                                <FileText className="h-5 w-5 text-gold-400" />
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest text-zinc-300 group-hover:text-gold-400">Financials</span>
                        </Link>
                        <Link to="/talent" className="flex items-center p-4 rounded-2xl bg-zinc-950 border border-gold-900/10 hover:border-gold-400/30 transition-all group">
                            <div className="w-10 h-10 rounded-xl bg-gold-400/10 flex items-center justify-center mr-4">
                                <Briefcase className="h-5 w-5 text-gold-400" />
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest text-zinc-300 group-hover:text-gold-400">Talent Pool</span>
                        </Link>
                    </div>

                    <div className="bg-gold-400 p-8 rounded-[2rem] text-black shadow-xl relative overflow-hidden group cursor-pointer hover:bg-gold-300 transition-all">
                        <h3 className="text-xl font-black uppercase tracking-tighter mb-2 relative z-10">Premium Support</h3>
                        <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 relative z-10">Get 24/7 dedicated help</p>
                        <Calendar className="absolute bottom-[-10px] right-[-10px] h-24 w-24 opacity-10 group-hover:scale-110 transition-transform" />
                    </div>
                </div>
            </div>
        </div>
    );
}