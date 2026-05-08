import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const commLogs = [
    { date: 'Oct 24, 2023', time: '09:14 AM', recipient: 'Jane Doe', email: 'jane.doe@school.edu', type: 'Email', subject: 'Weekly Academic Performance Report', content: 'Dear Mrs. Doe, your son\'s math grades...', status: 'Delivered', variant: 'tertiary' as const, initials: 'JD' },
    { date: 'Oct 24, 2023', time: '08:45 AM', recipient: 'Mark Smith', phone: '+1 (555) 0123-456', type: 'SMS', subject: 'Urgent: School Bus Delay', content: 'Route 7 will be 15 minutes late...', status: 'Failed', variant: 'error' as const, initials: 'MS' },
    { date: 'Oct 24, 2023', time: '07:30 AM', recipient: 'Alice Liu', email: 'alice.liu@gmail.com', type: 'Email', subject: 'Tuition Receipt: #INV-9021', content: 'Your payment for the Fall semester...', status: 'Pending', variant: 'surface' as const, initials: 'AL' },
    { date: 'Oct 25, 2023', time: '09:00 AM', recipient: 'Brian Kemp', email: 'b.kemp@workplace.com', type: 'Email', subject: 'PTA Meeting Reminder', content: 'Don\'t forget the monthly meeting in the gym...', status: 'Scheduled', variant: 'secondary' as const, initials: 'BK' },
    { date: 'Oct 24, 2023', time: '06:20 AM', recipient: 'Ria Evans', phone: '+1 (555) 0987-654', type: 'SMS', subject: 'Daily Attendance Confirmation', content: 'Attendance for Ria has been recorded...', status: 'Delivered', variant: 'tertiary' as const, initials: 'RE' },
];

export function CommunicationLogs() {
    return (
        <div className="space-y-10">
            {/* Page Header */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-on-surface tracking-tight font-headline">Communication Logs</h1>
                    <p className="text-on-surface-variant mt-2 font-medium">Monitor and track every interaction across SMS and Email channels.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="surface" icon="file_download">Export CSV</Button>
                    <Button icon="refresh" className="shadow-lg shadow-primary/20">Refresh Data</Button>
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Total Messages Sent', value: '12,482', trend: '+12%', trendVariant: 'tertiary' },
                    { label: 'Success Rate', value: '98.4%', trend: 'Stable', trendVariant: 'tertiary' },
                    { label: 'Failed Delivery', value: '194', trend: '-2.1%', trendVariant: 'error', textVariant: 'error' },
                    { label: 'Scheduled Today', value: '850', trend: 'Queue', trendVariant: 'primary', textVariant: 'primary' },
                ].map((stat, idx) => (
                    <Card key={idx} className="p-6 border-none shadow-sm space-y-2 bg-white">
                        <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">{stat.label}</p>
                        <div className="flex items-baseline gap-2">
                            <span className={`text-3xl font-black font-headline ${stat.textVariant === 'error' ? 'text-error' : stat.textVariant === 'primary' ? 'text-primary' : 'text-on-surface'}`}>{stat.value}</span>
                            <span className={`text-[10px] font-black uppercase tracking-wider ${stat.trendVariant === 'tertiary' ? 'text-tertiary' : stat.trendVariant === 'error' ? 'text-error' : 'text-primary'}`}>{stat.trend}</span>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Filters & Search */}
            <Card className="p-6 border-none shadow-sm flex flex-wrap gap-4 items-center bg-white">
                <div className="relative flex-1 min-w-[300px]">
                    <Input placeholder="Search by recipient name, email, or content..." icon="search" />
                </div>
                <div className="flex flex-wrap gap-3">
                    {['Date Range: Last 7 Days', 'Message Type: All', 'Status: All'].map((filter, idx) => (
                        <select key={idx} className="px-6 py-3 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary/20 font-bold text-xs uppercase tracking-widest outline-none shadow-inner">
                            <option>{filter}</option>
                        </select>
                    ))}
                </div>
            </Card>

            {/* Logs Table */}
            <Card className="border-none shadow-sm overflow-hidden p-0 bg-surface-container-low/30">
                <div className="overflow-x-auto">
                    <Table headers={['Date & Time', 'Recipient', 'Type', 'Subject / Content', 'Status', 'Action']}>
                        {commLogs.map((log, idx) => (
                            <TableRow key={idx} className="hover:bg-white transition-colors">
                                <TableCell>
                                    <div className="font-bold text-on-surface text-sm">{log.date}</div>
                                    <div className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">{log.time}</div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 rounded-full bg-surface-container flex items-center justify-center text-primary font-black text-[10px] shadow-inner">
                                            {log.initials}
                                        </div>
                                        <div>
                                            <div className="font-bold text-on-surface text-sm">{log.recipient}</div>
                                            <div className="text-[10px] font-bold text-on-surface-variant/40 lowercase tracking-tight">{log.email || log.phone}</div>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2 text-on-surface-variant/60 font-bold text-[10px] uppercase tracking-widest">
                                        <Icon name={log.type === 'Email' ? 'mail' : 'sms'} className="text-sm" />
                                        <span>{log.type}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="max-w-xs overflow-hidden">
                                    <div className="font-bold text-on-surface text-sm truncate">{log.subject}</div>
                                    <div className="text-[10px] font-medium text-on-surface-variant/40 truncate italic">"{log.content}"</div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={log.variant} className="text-[8px] font-black uppercase tracking-widest">{log.status}</Badge>
                                </TableCell>
                                <TableCell>
                                    <Button variant="ghost" size="icon" icon={log.status === 'Failed' ? 'rebase_edit' : 'visibility'} className="text-on-surface-variant/20 hover:text-primary" />
                                </TableCell>
                            </TableRow>
                        ))}
                    </Table>
                </div>
                <footer className="px-8 py-5 bg-surface-container-low/50 flex items-center justify-between border-t border-surface-container">
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Showing <span className="text-on-surface">1-10</span> of <span className="text-on-surface">2,482</span> records</p>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="icon" icon="chevron_left" className="h-9 w-9 text-on-surface-variant/20" />
                        <Button size="sm" className="h-9 px-4 text-[10px] font-black uppercase shadow-md">1</Button>
                        <Button variant="surface" size="sm" className="h-9 px-4 text-[10px] font-black uppercase">2</Button>
                        <Button variant="surface" size="sm" className="h-9 px-4 text-[10px] font-black uppercase">3</Button>
                        <Button variant="ghost" size="icon" icon="chevron_right" className="h-9 w-9 text-on-surface-variant/20" />
                    </div>
                </footer>
            </Card>
        </div>
    );
}
