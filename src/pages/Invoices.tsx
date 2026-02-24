import React, { useState } from 'react';
import {
    FileText,
    Download,
    Search,
    Filter,
    ArrowUpRight,
    ArrowDownLeft,
    DollarSign,
    Clock,
    CheckCircle2,
    AlertCircle,
    Edit2,
    Trash2
} from 'lucide-react';
import Modal from '../components/Modal';

export default function Invoices() {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [invoices, setInvoices] = useState([
        { id: 'INV-2024-001', facility: 'City View Care Home', amount: 2450.00, status: 'Paid', date: '2024-05-15', dueDate: '2024-05-22' },
        { id: 'INV-2024-002', facility: 'Sunset Residential', amount: 1820.50, status: 'Pending', date: '2024-05-18', dueDate: '2024-05-25' },
        { id: 'INV-2024-003', facility: 'Green Valley Clinic', amount: 3200.00, status: 'Overdue', date: '2024-05-10', dueDate: '2024-05-17' },
        { id: 'INV-2024-004', facility: 'City View Care Home', amount: 950.00, status: 'Paid', date: '2024-05-05', dueDate: '2024-05-12' },
    ]);

    const stats = [
        { label: 'Total Invoiced', value: '£42,500', icon: DollarSign, color: 'text-gold-400' },
        { label: 'Pending Payment', value: '£8,240', icon: Clock, color: 'text-amber-400' },
        { label: 'Overdue', value: '£3,200', icon: AlertCircle, color: 'text-red-400' },
    ];

    const handleCreateInvoice = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newInvoice = {
            id: `INV-2024-00${invoices.length + 1}`,
            facility: formData.get('facility') as string,
            amount: parseFloat(formData.get('amount') as string),
            status: 'Pending',
            date: new Date().toISOString().split('T')[0],
            dueDate: formData.get('dueDate') as string,
        };
        setInvoices([newInvoice, ...invoices]);
        setIsCreateModalOpen(false);
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this invoice?')) {
            setInvoices(invoices.filter(inv => inv.id !== id));
        }
    };

    const handleEdit = (inv: any) => {
        alert(`Edit functionality for ${inv.id} - In a real app, this would open a pre-filled modal.`);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-zinc-900/50 p-6 rounded-2xl border border-gold-900/20 backdrop-blur-sm">
                <div>
                    <h1 className="text-2xl md:text-3xl font-black text-gold-400 tracking-tighter uppercase whitespace-nowrap">Invoices</h1>
                    <p className="text-zinc-500 font-bold uppercase tracking-widest text-[9px] md:text-[10px] mt-1">Manage billing and financials</p>
                </div>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-gold-400 text-black px-5 md:px-6 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs tracking-widest hover:bg-gold-300 transition-all flex items-center uppercase shadow-lg w-fit"
                >
                    <FileText className="h-4 w-4 mr-2 stroke-[3px]" /> Create Invoice
                </button>
            </div>

            {/* Financial Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-zinc-900/50 p-6 rounded-3xl border border-gold-900/10 backdrop-blur-sm hover:border-gold-400/20 transition-all group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl bg-zinc-950 border border-gold-900/10 group-hover:scale-110 transition-transform`}>
                                <stat.icon className={`h-6 w-6 ${stat.color}`} />
                            </div>
                            <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">This Month</span>
                        </div>
                        <p className="text-zinc-500 font-black uppercase tracking-widest text-[10px]">{stat.label}</p>
                        <h3 className="text-3xl font-black text-zinc-100 mt-1">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Filters & Search */}
            <div className="bg-zinc-900/50 p-4 rounded-2xl border border-gold-900/20 backdrop-blur-sm flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gold-600" />
                    <input
                        type="text"
                        placeholder="Search by facility or invoice ID..."
                        className="w-full pl-12 pr-4 py-3 bg-zinc-950 border border-gold-900/10 rounded-xl text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50"
                    />
                </div>
                <div className="flex gap-4">
                    <button className="px-5 py-3 bg-zinc-950 border border-gold-900/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center hover:border-gold-400/30 transition-all">
                        <Filter className="h-4 w-4 mr-2" /> Filter By
                    </button>
                    <button className="px-5 py-3 bg-zinc-950 border border-gold-900/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-gold-600 flex items-center hover:border-gold-400/30 transition-all">
                        <Download className="h-4 w-4 mr-2" /> Export
                    </button>
                </div>
            </div>

            {/* Invoice List */}
            <div className="bg-zinc-900/50 rounded-[2rem] border border-gold-900/10 backdrop-blur-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gold-900/10">
                                <th className="px-4 md:px-8 py-4 md:py-5 text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-widest">Invoice</th>
                                <th className="px-4 md:px-8 py-5 text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-widest">Client</th>
                                <th className="hidden sm:table-cell px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Amount</th>
                                <th className="px-4 md:px-8 py-5 text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-widest">Status</th>
                                <th className="px-4 md:px-8 py-5 text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gold-900/5">
                            {invoices.map((inv) => (
                                <tr key={inv.id} className="hover:bg-gold-400/5 transition-colors group">
                                    <td className="px-4 md:px-8 py-4 md:py-6">
                                        <div>
                                            <p className="text-xs md:text-sm font-black text-zinc-100">{inv.id}</p>
                                            <p className="text-[8px] md:text-[10px] font-bold text-zinc-500 mt-1">{inv.date}</p>
                                        </div>
                                    </td>
                                    <td className="px-4 md:px-8 py-4 md:py-6">
                                        <p className="text-xs md:text-sm font-bold text-zinc-300 truncate max-w-[100px] md:max-w-none">{inv.facility}</p>
                                        <p className="text-[8px] font-black text-gold-600 sm:hidden mt-1">£{inv.amount.toLocaleString()}</p>
                                    </td>
                                    <td className="hidden sm:table-cell px-8 py-6">
                                        <p className="text-sm font-black text-gold-400">£{inv.amount.toLocaleString()}</p>
                                    </td>
                                    <td className="px-4 md:px-8 py-4 md:py-6">
                                        <span className={`text-[7px] md:text-[8px] font-black uppercase tracking-widest px-2 md:px-2.5 py-0.5 md:py-1 rounded-md border ${inv.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                                            inv.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                                'bg-red-500/10 text-red-500 border-red-500/20'
                                            }`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-8 py-4 md:py-6 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => handleEdit(inv)}
                                                className="h-8 w-8 md:h-10 md:w-10 rounded-lg md:rounded-xl bg-zinc-950 flex items-center justify-center border border-gold-900/10 hover:border-gold-400 transition-all text-gold-600"
                                            >
                                                <Edit2 className="h-3.5 w-3.5 md:h-4 md:w-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(inv.id)}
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

            {/* Create Invoice Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Generate New Invoice"
            >
                <form onSubmit={handleCreateInvoice} className="space-y-4">
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Facility / Client</label>
                        <input name="facility" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="e.g. City View Care Home" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Amount (GBP)</label>
                        <input name="amount" type="number" step="0.01" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" placeholder="0.00" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Due Date</label>
                        <input name="dueDate" type="date" required className="w-full bg-zinc-950 border border-gold-900/20 rounded-xl px-4 py-3 text-xs font-bold text-zinc-300 outline-none focus:ring-1 focus:ring-gold-400/50" />
                    </div>
                    <button type="submit" className="w-full bg-gold-400 text-black py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gold-300 transition-all mt-4">
                        Issue Invoice
                    </button>
                </form>
            </Modal>
        </div>
    );
}