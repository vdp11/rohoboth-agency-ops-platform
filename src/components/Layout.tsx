import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Briefcase,
    Users,
    Calendar,
    FileText,
    ShieldCheck,
    Bell,
    LogOut,
    Menu,
    X,
    Search,
    User,
    Clock,
    MessageSquare
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BottomNav from './BottomNav';

export default function Layout() {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const navigation = [
        { name: 'Dashboard', href: '/', icon: LayoutDashboard, roles: ['admin', 'client', 'applicant'] },
        { name: 'Job Board', href: '/jobs', icon: Briefcase, roles: ['admin', 'client', 'applicant'] },
        { name: 'Rota', href: '/rota', icon: Calendar, roles: ['admin', 'client', 'applicant'] },
        { name: 'Timesheets', href: '/timesheets', icon: Clock, roles: ['admin', 'client', 'applicant'] },
        { name: 'Pipeline', href: '/pipeline', icon: FileText, roles: ['admin', 'client'] },
        { name: 'Applicants', href: '/applicants', icon: Users, roles: ['admin'] },
        { name: 'Talent Pool', href: '/talent', icon: Search, roles: ['admin', 'client'] },
        { name: 'Invoices', href: '/invoices', icon: MessageSquare, roles: ['admin', 'client'] },
        { name: 'Compliance', href: '/policies', icon: ShieldCheck, roles: ['admin', 'applicant'] },
    ];

    const filteredNav = navigation.filter(item => !item.roles || item.roles.includes(user?.role));

    return (
        <div className="min-h-screen bg-black text-zinc-100 flex">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex flex-col w-72 bg-zinc-950 border-r border-gold-900/10 p-6">
                <div className="flex items-center gap-3 mb-10 px-2">
                    <div className="h-10 w-10 rounded-xl border border-gold-400 flex items-center justify-center bg-zinc-900 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                        <span className="text-gold-400 font-bold text-xl leading-none">RR</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-black tracking-tighter text-gold-400 leading-none">RENEW</h1>
                        <p className="text-[8px] font-bold text-gold-600 uppercase tracking-[0.2em]">OPERATIONS</p>
                    </div>
                </div>

                <nav className="flex-1 space-y-1">
                    {filteredNav.map((item) => {
                        const isActive = location.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${isActive
                                    ? 'bg-gold-400 text-black font-bold shadow-[0_4px_12px_rgba(212,175,55,0.2)]'
                                    : 'text-zinc-500 hover:text-gold-400 hover:bg-gold-400/5'
                                    }`}
                            >
                                <item.icon className={`h-5 w-5 ${isActive ? 'stroke-[2.5px]' : 'group-hover:scale-110 transition-transform'}`} />
                                <span className="text-sm tracking-tight">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto pt-6 border-t border-gold-900/10">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-500 hover:text-red-400 hover:bg-red-400/5 transition-all w-full text-left"
                    >
                        <LogOut className="h-5 w-5" />
                        <span className="text-sm font-bold uppercase tracking-widest">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Top Header */}
                <header className="h-20 bg-zinc-950/50 backdrop-blur-xl border-b border-gold-900/10 flex items-center justify-between px-4 sm:px-6 lg:px-10 sticky top-0 z-20">
                    <div className="flex items-center gap-4 lg:hidden">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="p-2.5 bg-zinc-900 rounded-xl text-gold-400 border border-gold-900/10 active:scale-95 transition-transform"
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                        <div className="flex flex-col">
                            <span className="text-gold-400 font-extrabold tracking-tighter leading-none text-lg">RENEW</span>
                            <span className="text-[7px] font-black text-gold-600 tracking-[0.2em] uppercase leading-none mt-0.5">OPS</span>
                        </div>
                    </div>

                    <div className="hidden md:flex flex-1 max-w-xl mx-4 relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600 group-focus-within:text-gold-400 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search anything..."
                            className="w-full bg-zinc-900 border border-gold-900/10 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-gold-400/20 focus:border-gold-400/40 outline-none transition-all"
                        />
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <button className="relative p-2.5 bg-zinc-900 rounded-xl text-zinc-400 hover:text-gold-400 transition-colors border border-gold-900/5 active:scale-95">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-2 right-2 h-2 w-2 bg-gold-400 rounded-full border-2 border-zinc-900"></span>
                        </button>

                        <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-white/5">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-black text-zinc-100 uppercase tracking-wider">{user?.name}</p>
                                <p className="text-[10px] text-gold-600 font-bold uppercase tracking-widest">{user?.role}</p>
                            </div>
                            <Link to={`/applicant/${user?.id}`} className="h-10 w-10 rounded-xl bg-gold-400 text-black flex items-center justify-center font-black shadow-lg hover:scale-105 active:scale-95 transition-transform">
                                {user?.name?.charAt(0)}
                            </Link>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-10 pb-32 sm:pb-24 lg:pb-10">
                    <Outlet />
                </main>
            </div>

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
                    <div className="fixed inset-y-0 left-0 w-80 bg-zinc-950 border-r border-gold-900/20 p-6 flex flex-col animate-in slide-in-from-left duration-300">
                        <div className="flex items-center justify-between mb-10">
                            <div className="flex items-center gap-2">
                                <div className="h-8 w-8 rounded-lg border border-gold-400 flex items-center justify-center bg-zinc-900">
                                    <span className="text-gold-400 font-bold text-sm">RR</span>
                                </div>
                                <span className="font-black text-gold-400 tracking-tighter">RENEW</span>
                            </div>
                            <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-zinc-500">
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        <nav className="flex-1 space-y-1">
                            {filteredNav.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    onClick={() => setIsSidebarOpen(false)}
                                    className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${location.pathname === item.href
                                        ? 'bg-gold-400 text-black font-bold'
                                        : 'text-zinc-500'
                                        }`}
                                >
                                    <item.icon className="h-5 w-5" />
                                    <span className="text-sm font-bold uppercase tracking-widest">{item.name}</span>
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>
            )}

            {/* Mobile Navigation */}
            <BottomNav />
        </div>
    );
}