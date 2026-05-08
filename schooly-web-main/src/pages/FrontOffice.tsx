import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const visitors = [
    { name: 'Julianne Devis', id: 'VIS-8821', purpose: 'Admission Inquiry', phone: '+1 (555) 012-3456', time: '09:15 AM', status: 'Checked In' },
    { name: 'Marcus Klay', id: 'VIS-8820', purpose: 'Parent Meeting', phone: '+1 (555) 098-7654', time: '08:30 AM', status: 'Completed', outTime: '09:05 AM' },
    { name: 'Sarah Raines', id: 'VIS-8819', purpose: 'Vendor Visit', phone: '+1 (555) 234-5678', time: '10:00 AM', status: 'Checked In' },
];

const callLogs = [
    { name: 'Robert Chen', type: 'Incoming', duration: '4m 22s', time: '10:45 AM', note: 'Inquiry regarding the upcoming athletic department budget and equipment procurement.', followUp: '24 Oct', variant: 'error' },
    { name: 'Elena Rodriguez', type: 'Outgoing', duration: '12m 05s', time: '09:30 AM', note: 'Detailed discussion about the scholarship application process for the winter semester.', status: 'Completed', variant: 'tertiary' },
];

export function FrontOffice() {
    return (
        <div className="flex-1 flex flex-col gap-10">
            {/* Header */}
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-4">
                <div className="max-w-2xl space-y-4">
                    <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full">Front Office</Badge>
                        <span className="text-on-surface-variant/40 text-sm font-black uppercase tracking-widest">• Real-time Desk Management</span>
                    </div>
                    <h1 className="text-5xl font-black text-on-surface tracking-tight font-headline italic leading-none">Operations Hub</h1>
                    <p className="text-on-surface-variant font-medium opacity-60 text-lg leading-relaxed">
                        Manage institutional traffic and communications through our curated ledger system.
                        Streamline front-desk interactions with precision and ease.
                    </p>
                </div>

                <div className="flex gap-4">
                    <Button variant="surface" icon="filter_list" className="rounded-2xl px-8 h-14 text-xs font-black uppercase tracking-widest bg-white shadow-sm border border-surface-container">Filter</Button>
                    <Button icon="add" className="rounded-2xl px-10 h-14 text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20">Add Visitor</Button>
                </div>
            </header>

            {/* Tabs */}
            <div className="bg-surface-container-low/40 p-2 rounded-[1.5rem] self-start flex gap-2">
                <button className="px-10 py-3 rounded-xl bg-white shadow-lg text-[10px] font-black uppercase tracking-[0.2em] text-primary">Visitor Book</button>
                <button className="px-10 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40 hover:text-on-surface hover:bg-white/50 transition-all">Phone Call Log</button>
            </div>

            <div className="grid grid-cols-12 gap-8">
                {/* Left Column: Stats & Urgent */}
                <div className="col-span-12 lg:col-span-4 space-y-8">
                    <Card className="p-8 border-none shadow-xl shadow-primary/5 bg-white rounded-[2.5rem]">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mb-1">Today's Footfall</p>
                                <h3 className="text-5xl font-black font-headline text-on-surface tracking-tighter">42</h3>
                            </div>
                            <div className="p-4 bg-tertiary/5 text-tertiary rounded-2xl">
                                <Icon name="groups" className="text-3xl" />
                            </div>
                        </div>
                        <div className="flex items-center gap-3 text-emerald-500 font-black text-xs uppercase tracking-widest">
                            <Icon name="trending_up" />
                            <span>12% increase from yesterday</span>
                        </div>
                    </Card>

                    <Card className="p-8 border-none shadow-2xl shadow-primary/30 bg-primary text-on-primary rounded-[2.5rem] relative overflow-hidden group">
                        <div className="relative z-10 space-y-6">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Urgent Action</p>
                                <h4 className="text-2xl font-black font-headline tracking-tight">3 Pending Check-outs</h4>
                            </div>
                            <p className="text-sm font-medium text-white/60 leading-relaxed">Visitors have exceeded their expected stay duration. Please verify status.</p>
                            <Button className="w-full h-14 bg-white text-primary font-black text-xs uppercase tracking-widest rounded-2xl hover:scale-[1.02] active:scale-95 transition-all">Review Now</Button>
                        </div>
                        <Icon name="timer" className="absolute -right-8 -bottom-8 text-[12rem] text-white/5 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-1000" />
                    </Card>
                </div>

                {/* Right Column: Visitor Table */}
                <Card className="col-span-12 lg:col-span-8 border-none shadow-xl shadow-primary/5 bg-white rounded-[2.5rem] overflow-hidden p-0 flex flex-col">
                    <div className="px-10 py-8 flex items-center justify-between border-b border-surface-container/30">
                        <h3 className="text-2xl font-black font-headline tracking-tight text-on-surface">Recent Visitors</h3>
                        <div className="flex gap-2">
                            <Button variant="ghost" icon="download" className="text-on-surface-variant/20 hover:text-primary transition-colors p-2" />
                            <Button variant="ghost" icon="more_vert" className="text-on-surface-variant/20 hover:text-primary transition-colors p-2" />
                        </div>
                    </div>
                    <div className="flex-1 overflow-x-auto">
                        <Table headers={['Visitor Name', 'Purpose', 'Phone', 'Time', 'Status', 'Action']}>
                            {visitors.map((visitor, idx) => (
                                <TableRow key={idx} className="hover:bg-primary/5 transition-colors group">
                                    <TableCell className="px-10 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center font-black text-primary border border-surface-container shadow-inner">
                                                {visitor.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div className="space-y-0.5">
                                                <p className="text-sm font-black text-on-surface">{visitor.name}</p>
                                                <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">ID: {visitor.id}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-6 py-6 text-sm font-black text-on-surface-variant/60">{visitor.purpose}</TableCell>
                                    <TableCell className="px-6 py-6 text-sm font-black text-on-surface tracking-tight">{visitor.phone}</TableCell>
                                    <TableCell className="px-6 py-6">
                                        <div className="space-y-0.5">
                                            <p className="text-xs font-black text-on-surface">{visitor.time}</p>
                                            <p className="text-[9px] font-black text-on-surface-variant/30 uppercase tracking-widest">{visitor.outTime ? `Out: ${visitor.outTime}` : 'In Progress'}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell className="px-6 py-6">
                                        <Badge variant={visitor.status === 'Completed' ? 'surface' : 'tertiary'} className="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">
                                            {visitor.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="px-10 py-6">
                                        {visitor.status === 'Checked In' ? (
                                            <button className="text-primary font-black text-[10px] uppercase tracking-widest hover:underline decoration-2 underline-offset-4">Check-out</button>
                                        ) : (
                                            <Icon name="verified" className="text-emerald-500/30" />
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </Table>
                    </div>
                </Card>
            </div>

            {/* Communication Stream */}
            <div className="space-y-8 mt-4">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <h2 className="text-3xl font-black font-headline tracking-tight text-on-surface">Communication Stream</h2>
                        <p className="text-on-surface-variant font-medium opacity-40 text-sm">Recent phone logs and follow-up activities</p>
                    </div>
                    <Button icon="call" className="rounded-2xl px-8 h-14 text-xs font-black uppercase tracking-widest shadow-xl shadow-secondary/20 bg-secondary">Add Call Log</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-32">
                    {callLogs.map((log, idx) => (
                        <Card key={idx} className="p-8 border-none shadow-xl shadow-primary/5 bg-white rounded-[2.5rem] group hover:scale-[1.02] transition-all">
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center gap-4">
                                    <div className={`p-4 rounded-2xl ${log.variant === 'error' ? 'bg-rose-50 text-rose-500' : 'bg-emerald-50 text-emerald-500'}`}>
                                        <Icon name={log.type === 'Incoming' ? 'call_received' : 'call_made'} className="text-2xl" />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-on-surface text-lg">{log.name}</h4>
                                        <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">{log.type} • {log.duration}</p>
                                    </div>
                                </div>
                                <span className="text-[10px] font-black text-on-surface-variant/30 uppercase tracking-widest">{log.time}</span>
                            </div>
                            <p className="text-sm font-medium text-on-surface-variant/60 italic leading-relaxed mb-8 line-clamp-3">"{log.note}"</p>
                            <div className="flex items-center justify-between pt-6 border-t border-surface-container/30">
                                <div className="flex items-center gap-2">
                                    <Icon name={log.followUp ? 'event' : 'done_all'} className={`text-sm ${log.followUp ? 'text-secondary' : 'text-emerald-500'}`} />
                                    <span className="text-[10px] font-black text-on-surface uppercase tracking-widest">
                                        {log.followUp ? `Follow-up: ${log.followUp}` : 'Completed'}
                                    </span>
                                </div>
                                <button className="p-2 rounded-full hover:bg-primary/5 text-primary opacity-0 group-hover:opacity-100 transition-all">
                                    <Icon name="arrow_forward" />
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
