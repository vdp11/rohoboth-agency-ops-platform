import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Briefcase,
    Calendar,
    Users,
    User,
    Clock,
    Search
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function BottomNav() {
    const { user } = useAuth();
    const location = useLocation();

    const getNavItems = () => {
        const common = [
            { name: 'Home', href: '/', icon: LayoutDashboard },
            { name: 'Jobs', href: '/jobs', icon: Briefcase },
        ];

        if (user?.role === 'applicant') {
            return [
                ...common,
                { name: 'Rota', href: '/rota', icon: Calendar },
                { name: 'Time', href: '/timesheets', icon: Clock },
                { name: 'Profile', href: `/applicant/${user.id}`, icon: User },
            ];
        }

        if (user?.role === 'admin' || user?.role === 'client') {
            return [
                ...common,
                { name: 'Rota', href: '/rota', icon: Calendar },
                { name: 'Talent', href: '/talent', icon: Search },
                { name: 'Applicants', href: '/applicants', icon: Users },
            ];
        }

        return common;
    };

    const navItems = getNavItems();

    return (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-2">
            <div className="bg-zinc-950/80 backdrop-blur-2xl border border-gold-900/20 rounded-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] flex items-center justify-around p-2">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            to={item.href}
                            className={`flex flex-col items-center justify-center py-2 px-1 min-w-[64px] transition-all duration-300 relative group`}
                        >
                            <div className={`p-2 rounded-2xl transition-all duration-300 ${isActive
                                ? 'bg-gold-400 text-black shadow-[0_0_20px_rgba(212,175,55,0.3)] scale-110 -translate-y-1'
                                : 'text-zinc-500 hover:text-gold-400/70'
                                }`}>
                                <item.icon className="h-5 w-5 stroke-[2.5px]" />
                            </div>
                            <span className={`text-[9px] font-black uppercase tracking-widest mt-1 transition-all duration-300 ${isActive ? 'text-gold-400 opacity-100' : 'text-zinc-600 opacity-0 group-hover:opacity-100'
                                }`}>
                                {item.name}
                            </span>

                            {isActive && (
                                <div className="absolute -top-1 w-1 h-1 bg-gold-400 rounded-full shadow-[0_0_10px_#d4af37]"></div>
                            )}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}