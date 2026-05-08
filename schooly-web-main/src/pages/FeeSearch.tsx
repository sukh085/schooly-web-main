import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const feeStats = [
    { label: 'Total Expected', value: '$245,800.00', icon: 'account_balance', variant: 'primary' },
    { label: 'Total Collected', value: '$182,450.50', icon: 'check_circle', variant: 'tertiary', trend: '+12%' },
    { label: 'Partial Payments', value: '$24,120.00', icon: 'pending_actions', variant: 'secondary', trend: '48 Students' },
    { label: 'Overdue Balance', value: '$39,229.50', icon: 'error', variant: 'error', trend: 'Urgent' },
];

const studentRecords = [
    { name: 'Adrian Carter', id: '#ST8829', class: 'Class 10-A', total: '$4,200.00', paid: '$4,200.00', balance: '$0.00', lastPayment: 'Nov 12, 2023', status: 'Paid' },
    { name: 'Maya Roser', id: '#ST9012', class: 'Class 11-B', total: '$4,200.00', paid: '$1,500.00', balance: '$2,700.00', lastPayment: 'Sep 04, 2023', status: 'Overdue' },
    { name: 'Lucas Finch', id: '#ST8772', class: 'Class 10-A', total: '$4,200.00', paid: '$3,000.00', balance: '$1,200.00', lastPayment: 'Jan 10, 2024', status: 'Partial' },
    { name: 'Elena Vance', id: '#ST8122', class: 'Class 12-C', total: '$4,200.00', paid: '$4,200.00', balance: '$0.00', lastPayment: 'Feb 22, 2024', status: 'Paid' },
];

export function FeeSearch() {
    return (
        <div className="flex-1 flex flex-col gap-10">
            {/* Header */}
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="space-y-1">
                    <h1 className="text-5xl font-black text-on-surface tracking-tight font-headline italic">Fee Management</h1>
                    <p className="text-on-surface-variant font-medium opacity-60">Monitoring and processing student financial commitments.</p>
                </div>

                <div className="flex items-center gap-4">
                    <Button variant="surface" icon="upload_file" className="rounded-2xl px-8 h-14 text-xs font-black uppercase tracking-widest bg-white shadow-sm border border-surface-container">Export to Excel</Button>
                    <Button icon="send" className="rounded-2xl px-10 h-14 text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20">Send Reminders</Button>
                </div>
            </header>

            {/* Stats Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {feeStats.map((stat, idx) => (
                    <Card key={idx} className="p-8 border-none shadow-xl shadow-primary/5 bg-white group hover:scale-[1.02] transition-all">
                        <div className="flex items-center justify-between mb-6">
                            <div className={`p-4 rounded-[1.25rem] ${stat.variant === 'primary' ? 'bg-primary/5 text-primary' :
                                    stat.variant === 'secondary' ? 'bg-secondary/5 text-secondary' :
                                        stat.variant === 'tertiary' ? 'bg-tertiary/5 text-tertiary' :
                                            'bg-error/5 text-error'
                                }`}>
                                <Icon name={stat.icon} className="text-2xl" />
                            </div>
                            {stat.trend && (
                                <Badge variant={stat.variant as any} className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                                    {stat.trend}
                                </Badge>
                            )}
                        </div>
                        <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mb-1">{stat.label}</p>
                        <h3 className="text-3xl font-black font-headline text-on-surface tracking-tighter">{stat.value}</h3>
                    </Card>
                ))}
            </div>

            {/* Filters Section */}
            <Card className="p-10 border-none shadow-xl shadow-primary/5 bg-white rounded-[2.5rem]">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/5 text-primary rounded-xl">
                            <Icon name="filter_list" className="text-xl" />
                        </div>
                        <h4 className="text-2xl font-black font-headline tracking-tight text-on-surface">Search Filters</h4>
                    </div>
                    <div className="flex bg-surface-container-low p-1.5 rounded-[1.25rem] shadow-inner">
                        <button className="px-8 py-3 rounded-xl bg-white shadow-lg text-[10px] font-black uppercase tracking-widest text-primary">All Students</button>
                        <button className="px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 hover:text-on-surface transition-colors">Due Fees Only</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest ml-1">Class</label>
                        <select className="w-full bg-surface-container-low/30 border-none rounded-2xl px-6 py-4 text-sm font-bold text-on-surface focus:ring-2 focus:ring-primary/10 appearance-none cursor-pointer">
                            <option>All Classes</option>
                            <option>Class 10 - A</option>
                            <option>Class 11 - Science</option>
                        </select>
                    </div>
                    <div className="space-y-2 lg:col-span-1">
                        <label className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest ml-1">Student Name / ID</label>
                        <Input placeholder="Ex: John Doe / #ST230" className="h-14 rounded-2xl bg-surface-container-low/30 border-none px-6 text-sm font-bold" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest ml-1">Date Range</label>
                        <div className="relative group">
                            <Input value="Jan 2024 - Dec 2024" className="h-14 rounded-2xl bg-surface-container-low/30 border-none px-6 pr-12 text-sm font-bold cursor-pointer" readOnly />
                            <Icon name="calendar_today" className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/20 group-hover:text-primary transition-colors" />
                        </div>
                    </div>
                    <div className="flex items-end">
                        <Button className="w-full h-14 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/10">Apply Filters</Button>
                    </div>
                </div>
            </Card>

            {/* Data Table */}
            <Card className="border-none shadow-xl shadow-primary/5 overflow-hidden p-0 bg-white rounded-[2.5rem]">
                <div className="px-10 py-8 flex items-center justify-between border-b border-surface-container/30">
                    <h4 className="text-2xl font-black font-headline tracking-tight text-on-surface">Student Records</h4>
                    <Button variant="ghost" icon="print" className="text-primary font-black text-[10px] uppercase tracking-widest hover:bg-primary/5">Print Demand Bills</Button>
                </div>
                <Table headers={['Student Info', 'Total Fees', 'Amount Paid', 'Balance', 'Last Payment', 'Status', 'Actions']}>
                    {studentRecords.map((record, idx) => (
                        <TableRow key={idx} className="hover:bg-primary/5 transition-colors group">
                            <TableCell className="px-10 py-6">
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 rounded-2xl bg-surface-container-low overflow-hidden border border-surface-container shadow-inner flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <img src={`https://i.pravatar.cc/150?u=${record.name}`} alt={record.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="font-black text-on-surface text-base">{record.name}</p>
                                        <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">ID: {record.id} • {record.class}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell className="px-6 py-6 font-black text-on-surface text-right">{record.total}</TableCell>
                            <TableCell className={`px-6 py-6 font-black text-right ${record.status === 'Paid' ? 'text-emerald-500' : 'text-on-surface'}`}>{record.paid}</TableCell>
                            <TableCell className={`px-6 py-6 font-black text-right text-lg tracking-tighter ${record.status === 'Overdue' ? 'text-rose-500 animate-pulse' : record.status === 'Partial' ? 'text-amber-500' : 'text-on-surface'}`}>{record.balance}</TableCell>
                            <TableCell className="px-6 py-6 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">{record.lastPayment}</TableCell>
                            <TableCell className="px-6 py-6">
                                <Badge
                                    variant={record.status === 'Paid' ? 'tertiary' : record.status === 'Overdue' ? 'error' : 'secondary'}
                                    className="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm"
                                >
                                    {record.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="px-10 py-6">
                                <div className="flex items-center justify-center gap-1">
                                    {[
                                        { icon: 'history', label: 'History' },
                                        { icon: 'receipt', label: 'Receipt' },
                                        { icon: 'payments', label: 'Collect', primary: record.status !== 'Paid' },
                                    ].map((action, aIdx) => (
                                        <button
                                            key={aIdx}
                                            title={action.label}
                                            className={`p-3 rounded-xl transition-all ${action.primary ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-110' : 'text-on-surface-variant/20 hover:text-primary hover:bg-primary/5'}`}
                                        >
                                            <Icon name={action.icon} className="text-lg" />
                                        </button>
                                    ))}
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </Table>
            </Card>
        </div>
    );
}
