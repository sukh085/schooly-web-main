import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const activeComplaints = [
    { complainant: 'Robert Harrison', info: 'Parent of Grade 9-B', type: 'FEES', source: 'Front Desk', date: 'Oct 24, 2023', status: 'Pending', variant: 'error' as const },
    { complainant: 'Sarah Mitchell', info: 'Local Resident', type: 'NOISE', source: 'Online Portal', date: 'Oct 22, 2023', status: 'In Progress', variant: 'secondary' as const },
    { complainant: 'Marcus Chen', info: 'Vendor', type: 'PAYMENT', source: 'Call', date: 'Oct 20, 2023', status: 'Resolved', variant: 'tertiary' as const },
];

const postalRecords = [
    { from: 'Education Board', ref: 'REF-2023-881', to: 'Principal Office', address: '122 Sector 4, National Education Complex, City', date: 'Oct 25, 2023', note: 'Urgent: Syllabus Updates' },
    { from: 'Scholar Slate Admin', ref: 'OUT-4421-B', to: 'Ministry of Youth', address: 'PO Box 442, Government Plaza, 3rd Floor', date: 'Oct 24, 2023', note: 'Annual Performance Report' },
    { from: 'City Library', ref: 'LIB-880-PK', to: 'Head Librarian', address: 'Main St. Corner 5th, Central District', date: 'Oct 23, 2023', note: 'Book return notification' },
];

export function ComplaintsPostal() {
    return (
        <div className="space-y-10">
            {/* Page Header */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-on-surface tracking-tight font-headline">Complaints & Correspondence</h1>
                    <p className="text-on-surface-variant mt-2 text-lg font-medium leading-relaxed max-w-2xl">
                        Central hub for tracking feedback and mail records.
                    </p>
                </div>
                <div className="flex gap-4">
                    <Button variant="surface" icon="post_add" className="rounded-full px-6 shadow-sm">New Postal Record</Button>
                    <Button icon="add_circle" className="rounded-full px-6 shadow-xl shadow-primary/20">New Complaint</Button>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-8">
                {/* Complaints Section */}
                <section className="col-span-12 lg:col-span-8 space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-primary/10 text-primary rounded-xl">
                                <Icon name="feedback" />
                            </div>
                            <h2 className="text-2xl font-black font-headline">Active Complaints</h2>
                        </div>
                        <div className="flex bg-surface-container-low p-1 rounded-full shadow-inner">
                            <Button size="sm" className="bg-white text-primary shadow-sm rounded-full px-6 hover:bg-white text-[10px] font-black uppercase">Pending</Button>
                            <Button variant="ghost" size="sm" className="text-on-surface-variant hover:text-on-surface rounded-full px-6 text-[10px] font-black uppercase">Resolved</Button>
                        </div>
                    </div>

                    <Card className="border-none shadow-sm overflow-hidden p-0 bg-surface-container-low/30">
                        <div className="overflow-x-auto">
                            <Table headers={['Complainant', 'Type / Source', 'Date', 'Status', 'Actions']}>
                                {activeComplaints.map((complaint, idx) => (
                                    <TableRow key={idx} className="hover:bg-white transition-colors">
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="font-bold text-on-surface">{complaint.complainant}</span>
                                                <span className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest leading-none mt-1">{complaint.info}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Badge variant="surface" className="text-[8px] font-black">{complaint.type}</Badge>
                                                <span className="text-xs font-bold text-on-surface-variant/60">{complaint.source}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-xs font-bold text-on-surface-variant/40">{complaint.date}</TableCell>
                                        <TableCell className="text-center">
                                            <Badge variant={complaint.variant} className="text-[10px] font-black uppercase tracking-wider">{complaint.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {complaint.status === 'Resolved' ? (
                                                <Icon name="check_circle" className="text-tertiary text-sm" />
                                            ) : (
                                                <Button variant="ghost" size="sm" className="text-[10px] font-black uppercase tracking-widest text-primary hover:bg-transparent p-0">Resolve</Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </Table>
                        </div>
                    </Card>
                </section>

                {/* Postal Stats */}
                <section className="col-span-12 lg:col-span-4 space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="p-2 bg-secondary/10 text-secondary rounded-xl">
                            <Icon name="move_to_inbox" />
                        </div>
                        <h2 className="text-2xl font-black font-headline">Postal Stats</h2>
                    </div>

                    <div className="space-y-6">
                        <Card className="p-8 border-none bg-primary text-white shadow-2xl relative overflow-hidden group">
                            <div className="relative z-10 space-y-6">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Pending Dispatches</p>
                                    <h4 className="text-5xl font-black font-headline mt-2 leading-none">12</h4>
                                </div>
                                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-60">
                                    <Icon name="trending_up" className="text-sm" />
                                    <span>24% Increase this week</span>
                                </div>
                            </div>
                            <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                                <Icon name="outgoing_mail" className="text-[140px]" />
                            </div>
                        </Card>

                        <Card className="p-8 border-none shadow-sm space-y-6 bg-surface-container-low/30">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">Received Today</p>
                                <h4 className="text-4xl font-black text-on-surface font-headline leading-tight">08</h4>
                            </div>
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-slate-200 shadow-sm overflow-hidden">
                                        <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" className="w-full h-full object-cover" />
                                    </div>
                                ))}
                                <div className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-white bg-primary text-[10px] text-white font-black shadow-sm">+5</div>
                            </div>
                        </Card>
                    </div>
                </section>

                {/* Postal Tracking Table */}
                <section className="col-span-12 space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-tertiary/10 text-tertiary rounded-xl">
                                <Icon name="local_post_office" />
                            </div>
                            <h2 className="text-2xl font-black font-headline">Postal Tracking</h2>
                        </div>
                        <div className="flex bg-surface-container-low p-1 rounded-full shadow-inner">
                            <Button size="sm" className="bg-white text-primary shadow-sm rounded-full px-8 hover:bg-white text-[10px] font-black uppercase">All Records</Button>
                            <Button variant="ghost" size="sm" className="text-on-surface-variant hover:text-on-surface rounded-full px-8 text-[10px] font-black uppercase">Incoming</Button>
                            <Button variant="ghost" size="sm" className="text-on-surface-variant hover:text-on-surface rounded-full px-8 text-[10px] font-black uppercase">Outgoing</Button>
                        </div>
                    </div>

                    <Card className="border-none shadow-sm overflow-hidden p-0 bg-surface-container-low/30">
                        <div className="overflow-x-auto">
                            <Table headers={['From Title', 'Reference No', 'To Title', 'Address', 'Date', 'Note']}>
                                {postalRecords.map((record, idx) => (
                                    <TableRow key={idx} className="hover:bg-white transition-colors">
                                        <TableCell className="font-bold text-on-surface">{record.from}</TableCell>
                                        <TableCell>
                                            <code className="text-[10px] font-black text-primary bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/5 uppercase tracking-wider">{record.ref}</code>
                                        </TableCell>
                                        <TableCell className="text-sm font-bold text-on-surface-variant/60">{record.to}</TableCell>
                                        <TableCell className="text-[10px] font-bold text-on-surface-variant/30 uppercase tracking-widest max-w-xs truncate">{record.address}</TableCell>
                                        <TableCell className="text-xs font-bold text-on-surface-variant/40">{record.date}</TableCell>
                                        <TableCell className="text-xs italic text-on-surface-variant/60 font-medium font-body">{record.note}</TableCell>
                                    </TableRow>
                                ))}
                            </Table>
                        </div>
                    </Card>
                </section>
            </div>
        </div>
    );
}
