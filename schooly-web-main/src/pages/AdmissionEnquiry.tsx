import { useMemo, useState } from 'react';
import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Table, TableRow, TableCell } from '../components/ui/Table';
import { NewEnquiryModal, type EnquirySource, type EnquiryStatus, type NewEnquiryPayload } from '../components/enquiry/NewEnquiryModal';

type EnquiryRow = {
    name: string;
    parent: string;
    phone: string;
    date: string;
    follow: string;
    followAlert?: boolean;
    source: EnquirySource | string;
    status: EnquiryStatus | string;
    variant: 'tertiary' | 'secondary' | 'surface' | 'error';
    initials: string;
};

const initialEnquiries: EnquiryRow[] = [
    { name: 'Ethan James', parent: 'Robert James', phone: '+1 234 567 8901', date: 'Oct 12, 2023', follow: 'Oct 20', source: 'Website', status: 'Converted', variant: 'tertiary' as const, initials: 'EJ' },
    { name: 'Sophia Miller', parent: 'David Miller', phone: '+1 987 654 3210', date: 'Oct 14, 2023', follow: 'Today', followAlert: true, source: 'Referral', status: 'Active', variant: 'secondary' as const, initials: 'SM' },
    { name: 'Liam Wilson', parent: 'Sarah Wilson', phone: '+1 555 019 2233', date: 'Oct 08, 2023', follow: 'Oct 15', source: 'Social Media', status: 'Passive', variant: 'surface' as const, initials: 'LW' },
    { name: 'Ava Garcia', parent: 'Maria Garcia', phone: '+1 321 456 7890', date: 'Oct 02, 2023', follow: 'Overdue', followAlert: true, source: 'Website', status: 'Lost', variant: 'error' as const, initials: 'AG' },
];

function buildInitials(fullName: string) {
    return fullName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

function getStatusVariant(status: string): EnquiryRow['variant'] {
    if (status === 'Converted') return 'tertiary';
    if (status === 'Active') return 'secondary';
    if (status === 'Lost') return 'error';
    return 'surface';
}

export function AdmissionEnquiry() {
    const [isNewEnquiryOpen, setIsNewEnquiryOpen] = useState(false);
    const [enquiries, setEnquiries] = useState<EnquiryRow[]>(initialEnquiries);

    const totalEnquiriesLabel = useMemo(() => `Showing ${enquiries.length} of ${enquiries.length} enquiries`, [enquiries.length]);

    const handleCreateEnquiry = (payload: NewEnquiryPayload) => {
        const followDate = payload.followUp
            ? new Date(payload.followUp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
            : 'Pending';

        const createdDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

        const nextRow: EnquiryRow = {
            name: payload.studentName,
            parent: payload.parentName,
            phone: payload.phone,
            date: createdDate,
            follow: followDate,
            source: payload.source,
            status: payload.status,
            variant: getStatusVariant(payload.status),
            initials: buildInitials(payload.studentName),
        };

        setEnquiries((previous) => [nextRow, ...previous]);
    };

    return (
        <div className="space-y-10">
            {/* Header Section */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black text-on-surface tracking-tight font-headline">Admission Enquiry</h1>
                    <p className="text-on-surface-variant font-medium mt-1">Manage and track potential student registrations</p>
                </div>
                <Button
                    size="lg"
                    icon="add"
                    className="bg-primary text-white shadow-xl shadow-primary/20 rounded-full px-8"
                    onClick={() => setIsNewEnquiryOpen(true)}
                >
                    New Enquiry
                </Button>
            </header>

            {/* Bento Filter Grid */}
            <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: 'Date Range', value: 'Last 30 Days', icon: 'calendar_month' },
                    { label: 'Source', value: 'All Sources', type: 'select', options: ['All Sources', 'Website', 'Social Media', 'Referral'] },
                    { label: 'Status', value: 'All Status', type: 'select', options: ['All Status', 'Active', 'Converted', 'Passive'] },
                ].map((filter, idx) => (
                    <Card key={idx} className="p-4 border-none shadow-sm flex flex-col justify-between bg-surface-container-low/50">
                        <label className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest leading-none mb-2">{filter.label}</label>
                        <div className="flex items-center justify-between">
                            {filter.type === 'select' ? (
                                <select className="bg-transparent border-none text-sm font-bold focus:ring-0 p-0 outline-none w-full">
                                    {filter.options?.map(opt => <option key={opt}>{opt}</option>)}
                                </select>
                            ) : (
                                <>
                                    <span className="text-sm font-bold text-on-surface">{filter.value}</span>
                                    <Icon name={filter.icon!} className="text-primary text-sm" />
                                </>
                            )}
                        </div>
                    </Card>
                ))}
                <Button className="h-full rounded-2xl shadow-lg shadow-primary/10" icon="filter_list">Apply Filters</Button>
            </section>

            {/* Main Content Area */}
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-grow space-y-6 min-w-0">
                    <Card className="border-none shadow-sm overflow-hidden p-0 bg-surface-container-low/30">
                        <div className="overflow-x-auto">
                            <Table headers={['Student Name', 'Parent Name', 'Phone', 'Date/Follow-up', 'Source', 'Status', 'Actions']}>
                                {enquiries.map((enquiry, idx) => (
                                    <TableRow key={idx} className="hover:bg-white transition-colors border-l-4 border-transparent hover:border-primary">
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-[10px] shadow-inner ${enquiry.variant === 'tertiary' ? 'bg-tertiary/10 text-tertiary' : enquiry.variant === 'secondary' ? 'bg-secondary/10 text-secondary' : 'bg-surface-container text-on-surface-variant/60'}`}>
                                                    {enquiry.initials}
                                                </div>
                                                <span className="font-bold text-on-surface">{enquiry.name}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-sm text-on-surface-variant/60 font-medium">{enquiry.parent}</TableCell>
                                        <TableCell className="text-xs font-bold text-on-surface-variant/40">{enquiry.phone}</TableCell>
                                        <TableCell>
                                            <div className="text-sm font-bold text-on-surface">{enquiry.date}</div>
                                            <div className={`text-[10px] font-black uppercase tracking-widest ${enquiry.followAlert ? 'text-error' : 'text-on-surface-variant/30'}`}>
                                                Follow: {enquiry.follow}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="surface" className="text-[8px]">{enquiry.source}</Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={enquiry.variant} className="text-[8px]">{enquiry.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" icon="visibility" className="text-primary" />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </Table>
                        </div>
                        <div className="px-8 py-5 bg-surface-container-low/50 flex items-center justify-between border-t border-surface-container">
                            <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">{totalEnquiriesLabel}</p>
                            <div className="flex gap-2">
                                <Button variant="surface" size="sm" className="px-4 text-[10px] font-black uppercase tracking-widest">Prev</Button>
                                <Button size="sm" className="px-4 text-[10px] font-black uppercase tracking-widest shadow-md">Next</Button>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Quick View Sidebar */}
                <Card className="w-full lg:w-96 p-0 border-none shadow-xl flex flex-col bg-white shrink-0">
                    <div className="p-6 border-b border-surface-container flex items-center justify-between">
                        <h3 className="font-bold text-lg font-headline">Quick View</h3>
                        <Button variant="ghost" size="icon" icon="close" className="text-on-surface-variant/20" />
                    </div>
                    <div className="p-8 space-y-8 flex-grow">
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl font-black mb-4 shadow-inner">
                                SM
                            </div>
                            <h4 className="text-xl font-bold font-headline">Sophia Miller</h4>
                            <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mt-1">ID: #ADM-2023-084</p>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest block mb-3 ml-1">Detailed Notes</label>
                                <div className="bg-surface-container-low/50 p-5 rounded-2xl text-sm italic text-on-surface-variant leading-relaxed border-l-4 border-primary shadow-sm">
                                    "Parent is interested in the International Baccalaureate program. Specifically asked about science labs and extra-curricular athletic programs."
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest block mb-4 ml-1">Recent History</label>
                                <div className="space-y-6 ml-2">
                                    {[
                                        { title: 'Inbound Call', time: 'Today, 10:45 AM', active: true },
                                        { title: 'Document Upload', time: 'Oct 14, 2:30 PM' },
                                        { title: 'Initial Query', time: 'Oct 14, 11:20 AM' },
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex gap-4 relative">
                                            {idx !== 2 && <div className="absolute left-[5px] top-3 w-0.5 h-10 bg-surface-container"></div>}
                                            <div className={`w-2.5 h-2.5 rounded-full mt-1.5 z-10 shadow-sm ${item.active ? 'bg-primary scale-125' : 'bg-surface-container'}`}></div>
                                            <div>
                                                <p className={`text-xs font-bold ${item.active ? 'text-on-surface' : 'text-on-surface-variant/40'}`}>{item.title}</p>
                                                <p className="text-[9px] font-bold text-on-surface-variant/40 uppercase tracking-widest">{item.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 bg-surface-container-low/30 border-t border-surface-container rounded-b-xl">
                        <div className="flex gap-3">
                            <Button variant="surface" className="flex-grow rounded-full py-3 text-[10px] font-black uppercase tracking-widest shadow-sm">Add Note</Button>
                            <Button className="flex-grow rounded-full py-3 text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20">Follow Up</Button>
                        </div>
                    </div>
                </Card>
            </div>

            <NewEnquiryModal
                isOpen={isNewEnquiryOpen}
                onClose={() => setIsNewEnquiryOpen(false)}
                onCreate={handleCreateEnquiry}
            />
        </div>
    );
}
