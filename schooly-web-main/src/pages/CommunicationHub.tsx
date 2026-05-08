import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const templates = [
    { category: 'Finance', name: 'Monthly Fee Reminder', preview: 'Friendly reminder regarding upcoming fee...', variant: 'tertiary' },
    { category: 'Academic', name: 'Mid-Term Exam Schedule', preview: 'The mid-term examinations for Grade...', variant: 'secondary' },
    { category: 'Emergency', name: 'Urgent School Closure', preview: 'Due to unforeseen weather conditions...', variant: 'error', border: true },
    { category: 'Event', name: 'Annual Sports Meet \'24', preview: 'Join us for the most awaited event of...', variant: 'surface' },
];

const broadcasts = [
    { recipient: 'Grade 12 (All)', subject: 'Graduation Ceremony Details', method: ['mail', 'sms'], status: 'Delivered', date: 'Oct 12, 10:45 AM' },
    { recipient: 'All Teachers', subject: 'Staff Meeting Agenda', method: ['mail'], status: 'Scheduled', date: 'Oct 15, 08:00 AM' },
];

export function CommunicationHub() {
    return (
        <div className="flex-1 flex flex-col gap-10">
            {/* Header */}
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-4">
                <div className="max-w-2xl space-y-4">
                    <h1 className="text-5xl font-black text-on-surface tracking-tight font-headline italic leading-none">Communication Hub</h1>
                    <p className="text-on-surface-variant font-medium opacity-60 text-lg leading-relaxed">
                        Broadcast messages, manage templates, and schedule alerts for your institution.
                    </p>
                </div>

                <div className="flex gap-2 p-2 bg-surface-container-low/40 rounded-[1.5rem]">
                    <button className="px-8 py-3 rounded-xl bg-white shadow-lg text-[10px] font-black uppercase tracking-widest text-primary">New Message</button>
                    <button className="px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 hover:text-on-surface transition-all">Templates</button>
                    <button className="px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 hover:text-on-surface transition-all">Scheduled</button>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-8">
                {/* Composition Area */}
                <Card className="col-span-12 lg:col-span-8 p-10 bg-white border-none shadow-xl shadow-primary/5 rounded-[3rem] space-y-10 relative overflow-hidden">
                    <div className="flex items-center justify-between relative z-10">
                        <h3 className="text-2xl font-black font-headline tracking-tight flex items-center gap-3">
                            <Icon name="edit_note" className="text-primary text-3xl" />
                            Draft New Broadcast
                        </h3>
                        <div className="flex gap-2">
                            <Badge variant="tertiary" className="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">
                                <Icon name="check_circle" className="text-[12px] mr-1" />
                                SMS ENABLED
                            </Badge>
                            <Badge variant="secondary" className="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">
                                <Icon name="mail" className="text-[12px] mr-1" />
                                EMAIL ENABLED
                            </Badge>
                        </div>
                    </div>

                    <div className="space-y-8 relative z-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest ml-1">Send To</label>
                                <div className="relative group">
                                    <select className="w-full h-14 bg-surface-container-low/30 border-none rounded-2xl px-6 appearance-none focus:ring-2 focus:ring-primary/20 transition-all font-black text-sm text-on-surface">
                                        <option>Select Group (Grade/Section)</option>
                                        <option>Grade 10 - All Sections</option>
                                        <option>Grade 11 - Science A</option>
                                        <option>All Staff Members</option>
                                        <option>Parent Representatives</option>
                                    </select>
                                    <Icon name="expand_more" className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant/20 group-hover:text-primary transition-colors" />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest ml-1">Urgency Level</label>
                                <div className="flex gap-2 h-14">
                                    <button className="flex-1 rounded-2xl bg-surface-container-low/30 text-[9px] font-black uppercase tracking-widest text-on-surface-variant/60 hover:bg-primary/5 transition-all">NORMAL</button>
                                    <button className="flex-1 rounded-2xl bg-surface-container-low/30 text-[9px] font-black uppercase tracking-widest text-on-surface-variant/60 hover:bg-primary/5 transition-all">HIGH</button>
                                    <button className="flex-1 rounded-2xl bg-rose-500 text-white text-[9px] font-black uppercase tracking-widest shadow-lg shadow-rose-200">URGENT</button>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest ml-1">Subject Line</label>
                            <Input placeholder="Enter message subject..." className="h-14 rounded-2xl bg-surface-container-low/30 border-none font-bold text-sm" />
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest ml-1">Message Content</label>
                            <textarea
                                className="w-full bg-surface-container-low/30 border-none rounded-[2rem] p-8 focus:ring-2 focus:ring-primary/20 transition-all resize-none font-medium leading-relaxed min-h-[250px]"
                                placeholder="Type your school announcement here..."
                            ></textarea>
                        </div>

                        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-8 border-t border-surface-container/30">
                            <div className="flex gap-6">
                                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 hover:text-primary transition-colors">
                                    <Icon name="attach_file" className="text-lg" />
                                    Attach File
                                </button>
                                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 hover:text-primary transition-colors">
                                    <Icon name="schedule" className="text-lg" />
                                    Schedule
                                </button>
                            </div>
                            <Button className="h-16 px-16 bg-primary text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl shadow-2xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                                Send Broadcast
                            </Button>
                        </div>
                    </div>
                    <Icon name="send" className="absolute -right-12 -bottom-12 text-[20rem] text-primary/5 -rotate-12 pointer-events-none" />
                </Card>

                {/* Sidebar: Templates & Quota */}
                <div className="col-span-12 lg:col-span-4 space-y-8">
                    <Card className="p-8 border-none shadow-xl shadow-primary/5 bg-surface-container-low/30 rounded-[3rem] space-y-6">
                        <div className="flex items-center justify-between px-2">
                            <h4 className="text-xl font-black font-headline text-on-surface">Quick Templates</h4>
                            <button className="p-3 bg-white rounded-xl text-primary shadow-sm hover:scale-110 active:scale-95 transition-all">
                                <Icon name="library_books" />
                            </button>
                        </div>
                        <div className="space-y-4">
                            {templates.map((tpl, idx) => (
                                <div key={idx} className={`p-6 rounded-[2rem] bg-white shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer group ${tpl.border ? 'ring-2 ring-rose-500/20' : ''}`}>
                                    <p className={`text-[9px] font-black uppercase tracking-widest mb-1 ${tpl.category === 'Finance' ? 'text-emerald-500' :
                                            tpl.category === 'Academic' ? 'text-violet-500' :
                                                tpl.category === 'Emergency' ? 'text-rose-500' :
                                                    'text-on-surface-variant/40'
                                        }`}>
                                        {tpl.category}
                                    </p>
                                    <h5 className="font-black text-on-surface group-hover:text-primary transition-colors">{tpl.name}</h5>
                                    <p className="text-[11px] font-medium text-on-surface-variant/40 mt-2 line-clamp-1 italic italic">"{tpl.preview}"</p>
                                </div>
                            ))}
                        </div>
                        <button className="w-full py-4 rounded-2xl border-2 border-dashed border-primary/20 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/5 transition-all">
                            + View Full Library
                        </button>
                    </Card>

                    <Card className="p-8 border-none shadow-xl shadow-primary/5 bg-white rounded-[3rem] space-y-8">
                        <h4 className="text-xl font-black font-headline text-on-surface px-2">Messaging Credits</h4>
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <div className="flex justify-between px-1">
                                    <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">SMS CREDITS</span>
                                    <span className="text-[10px] font-black text-on-surface tracking-tighter">8,420 / 10k</span>
                                </div>
                                <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
                                    <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: '84%' }}></div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between px-1">
                                    <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">EMAIL QUOTA</span>
                                    <span className="text-[10px] font-black text-emerald-500 tracking-widest">UNLIMITED</span>
                                </div>
                                <div className="h-2 w-full bg-emerald-50 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 rounded-full transition-all duration-1000" style={{ width: '100%' }}></div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Recent Activity */}
            <Card className="bg-surface-container-low/30 border-none rounded-[3rem] p-10 space-y-10">
                <div className="flex items-center justify-between px-2">
                    <h3 className="text-2xl font-black font-headline tracking-tight text-on-surface">Recent Broadcasts</h3>
                    <button className="text-primary font-black text-xs uppercase tracking-widest hover:underline decoration-2 underline-offset-4">View History</button>
                </div>
                <div className="overflow-x-auto">
                    <Table headers={['Recipients', 'Subject', 'Method', 'Status', 'Date']}>
                        {broadcasts.map((log, idx) => (
                            <TableRow key={idx} className="hover:bg-white/50 transition-colors group">
                                <TableCell className="px-10 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-primary/40">
                                            <Icon name={log.recipient.includes('Teachers') ? 'badge' : 'group'} />
                                        </div>
                                        <span className="font-black text-on-surface text-sm">{log.recipient}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="px-6 py-6 text-sm font-black text-on-surface opacity-60 leading-tight">{log.subject}</TableCell>
                                <TableCell className="px-6 py-6 font-black text-on-surface">
                                    <div className="flex gap-2">
                                        {log.method.map(m => <Icon key={m} name={m} className="text-sm opacity-20 group-hover:text-primary group-hover:opacity-100 transition-all" />)}
                                    </div>
                                </TableCell>
                                <TableCell className="px-6 py-6">
                                    <Badge variant={log.status === 'Delivered' ? 'tertiary' : 'secondary'} className="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">
                                        {log.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="px-10 py-6 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">{log.date}</TableCell>
                            </TableRow>
                        ))}
                    </Table>
                </div>
            </Card>
        </div>
    );
}
