import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

const weekdays = [
    { day: 'MON', date: '12' },
    { day: 'TUE', date: '13' },
    { day: 'WED', date: '14' },
    { day: 'THU', date: '15' },
    { day: 'FRI', date: '16' },
];

interface ScheduleSlot {
    subject?: string;
    title?: string;
    teacher?: string;
    room?: string;
    variant?: string;
    type?: 'special';
    label?: string;
}

interface ScheduleRow {
    time: string;
    type?: 'break';
    label?: string;
    slots?: (ScheduleSlot | null)[];
}

const schedule: ScheduleRow[] = [
    {
        time: '08:00 AM',
        slots: [
            { subject: 'Math', title: 'Advanced Calculus', teacher: 'Dr. Alan Turing', room: 'Lab 402', variant: 'primary' },
            null, // Tuesday empty
            { subject: 'English', title: 'Modern Literature', teacher: 'Ms. Virginia Woolf', variant: 'secondary' },
            { subject: 'Math', title: 'Advanced Calculus', teacher: 'Dr. Alan Turing', variant: 'primary' },
            { subject: 'History', title: 'Renaissance Art', teacher: 'Prof. L. Da Vinci', variant: 'tertiary' },
        ]
    },
    {
        time: '09:30 AM',
        slots: [
            { subject: 'Physics', title: 'Quantum Theory', teacher: 'Dr. N. Bohr', variant: 'secondary' },
            { subject: 'Math', title: 'Topology Basics', teacher: 'Prof. Euler', variant: 'primary' },
            { type: 'special', label: 'Self Study' },
            { subject: 'Physics', title: 'Lab Session', teacher: 'Dr. N. Bohr', variant: 'secondary' },
            null, // Friday empty
        ]
    },
    {
        time: '11:00 AM',
        type: 'break',
        label: 'Morning Break'
    },
    {
        time: '11:30 AM',
        slots: [
            null,
            { subject: 'History', title: 'Industrial Revolution', teacher: 'Prof. J. Watt', variant: 'tertiary' },
            { subject: 'English', title: 'Creative Writing', teacher: 'Ms. V. Woolf', variant: 'secondary' },
            null,
            { subject: 'Math', title: 'Statistics II', teacher: 'Dr. Bayes', variant: 'primary' },
        ]
    }
];

const unassignedItems = [
    { name: 'Chemistry', units: '2 Units Remaining', variant: 'primary' },
    { name: 'Art & Design', units: '1 Unit Remaining', variant: 'secondary' },
    { name: 'Geography', units: '1 Unit Remaining', variant: 'tertiary' },
    { name: 'PE / Sports', units: '3 Units Remaining', variant: 'primary' },
];

export function Timetable() {
    return (
        <div className="flex-1 flex flex-col gap-10">
            {/* Header */}
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div>
                    <nav className="flex items-center gap-2 text-[10px] font-black text-on-surface-variant/30 uppercase tracking-[0.2em] mb-3">
                        <span>Academics</span>
                        <Icon name="chevron_right" className="text-[10px]" />
                        <span className="text-primary/60">Class Timetable</span>
                    </nav>
                    <h1 className="text-5xl font-black font-headline tracking-tight text-on-surface">Weekly Schedule</h1>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-4 bg-white/40 backdrop-blur-md px-6 py-4 rounded-3xl border border-surface-container shadow-sm">
                        <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">Quick Edit</span>
                        <div className="w-10 h-5 bg-surface-container rounded-full relative">
                            <div className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                        </div>
                    </div>
                    <Button variant="surface" icon="picture_as_pdf" className="rounded-2xl px-8 h-14 text-xs font-black uppercase tracking-widest border border-surface-container bg-white shadow-sm">Export PDF</Button>
                    <Button icon="add" className="rounded-2xl px-10 h-14 text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20">Add Session</Button>
                </div>
            </header>

            <div className="flex flex-col xl:flex-row gap-12 items-start">
                {/* Main Grid */}
                <div className="flex-1 w-full space-y-8">
                    {/* Days Header */}
                    <div className="grid grid-cols-6 gap-6 px-4">
                        <div className="col-start-2 grid grid-cols-5 col-span-5 gap-6">
                            {weekdays.map((d, idx) => (
                                <div key={idx} className="text-center group">
                                    <span className="block text-[10px] font-black text-on-surface-variant/30 uppercase tracking-widest mb-1 group-hover:text-primary transition-colors">{d.day}</span>
                                    <span className="text-2xl font-black text-on-surface font-headline">{d.date}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Grid Content */}
                    <div className="space-y-6">
                        {schedule.map((row, rIdx) => {
                            if (row.type === 'break') {
                                return (
                                    <div key={rIdx} className="grid grid-cols-6 gap-6 items-center">
                                        <div className="text-right pr-4">
                                            <span className="text-[10px] font-black text-error/30 uppercase tracking-widest">{row.time}</span>
                                        </div>
                                        <div className="col-span-5 flex items-center gap-6">
                                            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-surface-container to-transparent opacity-50"></div>
                                            <div className="bg-surface-container-low px-8 py-2 rounded-full border border-surface-container flex items-center gap-3 shadow-inner">
                                                <Icon name="coffee" className="text-primary text-sm" />
                                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/60">{row.label}</span>
                                            </div>
                                            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-surface-container to-transparent opacity-50"></div>
                                        </div>
                                    </div>
                                );
                            }

                            return (
                                <div key={rIdx} className="grid grid-cols-6 gap-6">
                                    <div className="text-right pr-4 pt-6">
                                        <span className="text-[10px] font-black text-on-surface-variant/30 uppercase tracking-widest">{row.time}</span>
                                    </div>
                                    <div className="col-span-5 grid grid-cols-5 gap-6">
                                        {row.slots?.map((slot, sIdx) => {
                                            if (!slot) {
                                                return (
                                                    <div key={sIdx} className="bg-surface-container-low/20 rounded-[2rem] border-2 border-dashed border-surface-container/30 flex items-center justify-center group cursor-pointer hover:bg-primary/5 hover:border-primary/20 transition-all min-h-[160px]">
                                                        <Icon name="add_circle" className="text-surface-container group-hover:text-primary transition-colors text-2xl" />
                                                    </div>
                                                );
                                            }

                                            if (slot.type === 'special') {
                                                return (
                                                    <div key={sIdx} className="bg-surface-container-low/40 rounded-[2rem] border border-surface-container flex items-center justify-center p-6 text-center">
                                                        <span className="text-[10px] font-black text-on-surface-variant/30 uppercase tracking-[0.2em]">{slot.label}</span>
                                                    </div>
                                                );
                                            }

                                            return (
                                                <Card key={sIdx} className={`p-6 rounded-[2rem] min-h-[160px] group cursor-pointer transition-all hover:scale-[1.02] hover:shadow-2xl border-none ${slot.variant === 'primary' ? 'bg-primary/5 border-l-[6px] border-primary' :
                                                    slot.variant === 'secondary' ? 'bg-secondary/5 border-l-[6px] border-secondary' :
                                                        'bg-tertiary/5 border-l-[6px] border-tertiary'
                                                    }`}>
                                                    <div className="flex justify-between items-start mb-4">
                                                        <Badge variant={slot.variant as any} className="text-[8px] font-black uppercase tracking-widest px-3">{slot.subject}</Badge>
                                                        <Icon name="more_vert" className="text-on-surface-variant/20 group-hover:text-on-surface transition-colors" />
                                                    </div>
                                                    <h4 className="font-black text-on-surface tracking-tight leading-tight mb-2 font-headline">{slot.title}</h4>
                                                    <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">{slot.teacher}</p>
                                                    {slot.room && (
                                                        <div className="mt-6 flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-primary/40">
                                                            <Icon name="location_on" className="text-sm" />
                                                            {slot.room}
                                                        </div>
                                                    )}
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Side Panel: Unassigned Subjects */}
                <aside className="w-full xl:w-96 shrink-0 space-y-8">
                    <Card className="p-8 border-none shadow-xl shadow-primary/5 bg-white rounded-[2.5rem]">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="font-black font-headline text-2xl text-on-surface tracking-tight">Unassigned</h3>
                            <Badge variant="error" className="px-4 py-1 rounded-full text-[10px] font-black">4 Items</Badge>
                        </div>
                        <p className="text-[10px] text-on-surface-variant/40 font-black uppercase tracking-widest leading-relaxed mb-8">Drag these subjects into empty slots in the grid to schedule them.</p>

                        <div className="space-y-4">
                            {unassignedItems.map((item, idx) => (
                                <div key={idx} className="group flex items-center gap-4 bg-surface-container-low/30 p-5 rounded-[1.5rem] cursor-grab active:cursor-grabbing hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-surface-container">
                                    <Icon name="drag_indicator" className="text-on-surface-variant/20 group-hover:text-primary transition-colors" />
                                    <div>
                                        <h4 className="font-black text-on-surface text-sm">{item.name}</h4>
                                        <p className="text-[9px] font-black text-on-surface-variant/40 uppercase tracking-widest mt-1">{item.units}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 pt-10 border-t border-surface-container/50 space-y-6">
                            <h4 className="text-[10px] font-black text-on-surface uppercase tracking-[0.2em] opacity-40">Teacher Availability</h4>
                            <div className="flex flex-wrap gap-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className={`w-12 h-12 rounded-2xl border-4 border-white shadow-lg overflow-hidden relative ring-4 transition-all hover:scale-110 cursor-pointer ${i === 3 ? 'grayscale ring-rose-500/10' : 'ring-emerald-500/10'}`}>
                                        <img className="w-full h-full object-cover" src={`https://i.pravatar.cc/100?u=teacher${i}`} alt="teacher" />
                                        <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${i === 3 ? 'bg-rose-500' : 'bg-emerald-500'}`}></div>
                                    </div>
                                ))}
                                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-[10px] font-black text-on-surface-variant/40 border-4 border-white shadow-lg">
                                    +12
                                </div>
                            </div>
                        </div>
                    </Card>
                </aside>
            </div>
        </div>
    );
}
