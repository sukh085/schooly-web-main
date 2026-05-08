import { useState } from 'react';
import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

const calendarDays = [
    { day: 28, faded: true }, { day: 29, faded: true }, { day: 30, faded: true },
    { day: 1, exams: [{ name: 'Advanced Biology', type: 'primary' }] },
    { day: 2 },
    { day: 3, exams: [{ name: 'World History', type: 'secondary' }] },
    { day: 4, weekend: true },
    { day: 5 },
    { day: 6, exams: [{ name: 'Calculus BC', type: 'tertiary' }, { name: 'Lab Theory', type: 'primary' }], active: true },
    { day: 7 },
    { day: 8 },
    { day: 9, exams: [{ name: 'Sociology', type: 'secondary' }] },
    { day: 10 },
    { day: 11, weekend: true },
];

const recentEntries = [
    { name: 'Modern Literature Analysis', date: 'Oct', day: '12', time: '09:00 AM – 11:30 AM', room: 'Main Hall A', status: 'Confirmed', variant: 'tertiary' as const },
    { name: 'Microeconomics Foundations', date: 'Oct', day: '14', time: '01:00 PM – 03:00 PM', room: 'Exam Room 302', status: 'In Review', variant: 'secondary' as const },
];

const examGroups = [
    { name: 'Term 1 Finals', year: 'Autumn Cycle 2024', exams: 42, status: 'Active', icon: 'quiz', color: 'bg-primary/5 text-primary' },
    { name: 'Mid-Term Assessments', year: 'Spring 2024', exams: 28, status: 'Archived', icon: 'history_edu', color: 'bg-secondary/5 text-secondary' },
    { name: 'Annual Boards', year: 'AY 2024-25', exams: 18, status: 'Planning', icon: 'event_note', color: 'bg-tertiary/5 text-tertiary' },
];

export default function ExamGroupSchedule() {
    const [activeView, setActiveView] = useState<'calendar' | 'table'>('calendar');

    const typeStyles: Record<string, string> = {
        primary: 'bg-primary/5 text-primary border-primary',
        secondary: 'bg-secondary/5 text-secondary border-secondary',
        tertiary: 'bg-tertiary/5 text-tertiary border-tertiary',
    };

    return (
        <div className="space-y-10">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <nav className="flex items-center gap-2 text-on-surface-variant text-xs mb-2 font-medium">
                        <span>Examination</span>
                        <Icon name="chevron_right" className="text-xs" />
                        <span className="text-on-surface font-semibold">Exam Cycles</span>
                    </nav>
                    <h1 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface italic">Term 1 Finals</h1>
                    <p className="text-on-surface-variant mt-1 font-medium opacity-70">Manage scheduling, invigilation, and venues for the Autumn cycle.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex bg-surface-container rounded-full p-1.5 shadow-inner">
                        <button
                            onClick={() => setActiveView('calendar')}
                            className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${activeView === 'calendar' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
                        >
                            <Icon name="calendar_month" className="text-lg" fill={activeView === 'calendar'} />
                            Calendar
                        </button>
                        <button
                            onClick={() => setActiveView('table')}
                            className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${activeView === 'table' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
                        >
                            <Icon name="list_alt" className="text-lg" />
                            Table
                        </button>
                    </div>
                    <Button variant="ghost" size="icon" icon="more_vert" className="rounded-full" />
                </div>
            </header>

            {/* KPI Bento Grid */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { icon: 'description', iconColor: 'text-primary', iconBg: 'bg-primary/10', label: 'Total Exams', value: '42', sub: '+3 from last term', subColor: 'text-tertiary', orb: 'bg-primary/5' },
                    { icon: 'group_add', iconColor: 'text-secondary', iconBg: 'bg-secondary/10', label: 'Students Scheduled', value: '1,280', sub: '98.2% Total', subColor: 'text-on-surface-variant/60', orb: 'bg-secondary/5' },
                    { icon: 'event_busy', iconColor: 'text-error', iconBg: 'bg-error/10', label: 'Upcoming Deadlines', value: '03', sub: 'Due in 48h', subColor: 'text-error', orb: 'bg-error/5', ring: true },
                ].map((stat, idx) => (
                    <Card key={idx} className={`p-8 flex flex-col justify-between relative overflow-hidden group border-none shadow-sm ${stat.ring ? 'ring-2 ring-primary/10' : ''}`}>
                        <div className={`absolute top-0 right-0 w-32 h-32 ${stat.orb} rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500`} />
                        <div className="relative z-10">
                            <div className={`w-10 h-10 ${stat.iconBg} ${stat.iconColor} rounded-xl flex items-center justify-center mb-4`}>
                                <Icon name={stat.icon} />
                            </div>
                            <h3 className="text-on-surface-variant text-xs font-black uppercase tracking-wider">{stat.label}</h3>
                            <div className="flex items-baseline gap-2 mt-2">
                                <span className="text-4xl font-extrabold font-headline text-on-surface">{stat.value}</span>
                                <span className={`${stat.subColor} font-bold text-xs`}>{stat.sub}</span>
                            </div>
                        </div>
                    </Card>
                ))}
            </section>

            {/* Exam Groups Mini-List */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {examGroups.map((group, idx) => (
                    <button key={idx} className={`p-6 rounded-2xl bg-white border-2 transition-all duration-300 text-left hover:shadow-lg group ${idx === 0 ? 'border-primary/20 shadow-md' : 'border-surface-container hover:border-primary/10'}`}>
                        <div className="flex items-center gap-4 mb-3">
                            <div className={`w-10 h-10 ${group.color} rounded-xl flex items-center justify-center ${idx === 0 ? 'ring-2 ring-primary/10' : ''}`}>
                                <Icon name={group.icon} />
                            </div>
                            <Badge variant={idx === 0 ? 'primary' : idx === 1 ? 'surface' : 'tertiary'} className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                                {group.status}
                            </Badge>
                        </div>
                        <h4 className="font-black text-on-surface tracking-tight">{group.name}</h4>
                        <p className="text-[10px] text-on-surface-variant/50 font-black uppercase tracking-widest mt-1">{group.year} • {group.exams} Exams</p>
                    </button>
                ))}
            </section>

            {/* Calendar / Table View */}
            {activeView === 'calendar' ? (
                <Card className="p-10 border-none shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-6">
                            <h2 className="text-2xl font-extrabold font-headline italic">October 2024</h2>
                            <div className="flex gap-2">
                                <Button variant="surface" size="icon" icon="chevron_left" className="h-10 w-10 min-w-0 rounded-full" />
                                <Button variant="surface" size="icon" icon="chevron_right" className="h-10 w-10 min-w-0 rounded-full" />
                            </div>
                        </div>
                        <div className="hidden md:flex gap-5">
                            {[
                                { color: 'bg-primary', label: 'Core Science' },
                                { color: 'bg-secondary', label: 'Humanities' },
                                { color: 'bg-tertiary', label: 'Mathematics' },
                            ].map((l) => (
                                <div key={l.label} className="flex items-center gap-2 text-[10px] font-black text-on-surface-variant uppercase tracking-wider">
                                    <span className={`w-3 h-3 rounded-full ${l.color}`} />
                                    {l.label}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-3">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                            <div key={day} className="text-center text-on-surface-variant/40 text-[10px] font-black uppercase tracking-widest pb-3">{day}</div>
                        ))}
                        {calendarDays.map((d, idx) => (
                            <div
                                key={idx}
                                className={`min-h-[120px] rounded-2xl p-3 border-2 transition-all duration-300 cursor-pointer ${
                                    d.faded
                                        ? 'bg-surface-container-low/20 border-transparent opacity-30'
                                        : d.weekend
                                        ? 'bg-surface-container/30 border-transparent'
                                        : d.active
                                        ? 'bg-white border-primary shadow-xl shadow-primary/10 ring-4 ring-primary/5 scale-[1.02]'
                                        : 'bg-white border-surface-container hover:border-primary/20 hover:shadow-md'
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <span className={`text-sm font-black ${d.active ? 'text-primary' : 'text-on-surface'} ${d.faded || d.weekend ? 'opacity-50' : ''}`}>{d.day}</span>
                                    {d.active && <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />}
                                </div>
                                <div className="mt-2 space-y-1">
                                    {d.exams?.map((e, ei) => (
                                        <div key={ei} className={`p-1.5 rounded-lg text-[9px] font-black border-l-[3px] truncate ${typeStyles[e.type]}`}>
                                            {e.name}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            ) : (
                <Card className="border-none shadow-sm overflow-hidden p-0">
                    <div className="px-10 py-6 border-b border-surface-container/30">
                        <h2 className="text-xl font-black font-headline italic text-on-surface">Schedule Table View</h2>
                    </div>
                    <div className="divide-y divide-surface-container/20">
                        {recentEntries.concat([
                            { name: 'Advanced Biology', date: 'Oct', day: '01', time: '08:00 AM – 10:00 AM', room: 'Lab Block B', status: 'Confirmed', variant: 'tertiary' as const },
                            { name: 'Calculus BC', date: 'Oct', day: '06', time: '10:00 AM – 12:30 PM', room: 'Exam Room 104', status: 'Confirmed', variant: 'tertiary' as const },
                        ]).map((entry, idx) => (
                            <div key={idx} className="px-10 py-5 flex items-center justify-between hover:bg-primary/5 transition-all group">
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 bg-surface-container rounded-xl flex flex-col items-center justify-center shrink-0">
                                        <span className="text-[9px] font-black uppercase text-on-surface-variant/50">{entry.date}</span>
                                        <span className="text-lg font-black leading-none text-on-surface">{entry.day}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-black text-on-surface tracking-tight">{entry.name}</h4>
                                        <p className="text-xs text-on-surface-variant flex items-center gap-1 font-medium mt-0.5">
                                            <Icon name="schedule" className="text-xs" /> {entry.time}
                                        </p>
                                    </div>
                                </div>
                                <div className="hidden md:flex flex-col items-center">
                                    <span className="text-sm font-black text-on-surface">{entry.room}</span>
                                    <p className="text-[9px] text-on-surface-variant/50 uppercase tracking-widest font-black">Room</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Badge variant={entry.variant} className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full">{entry.status}</Badge>
                                    <button className="p-2 rounded-xl text-on-surface-variant/30 hover:text-primary hover:bg-primary/5 transition-all">
                                        <Icon name="edit" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            )}

            {/* Bottom Asymmetric Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Recent Entries */}
                <div className="lg:col-span-3 space-y-5">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-black font-headline italic text-on-surface">Recent Entries</h3>
                        <Button variant="ghost" size="sm" icon="chevron_right" iconPosition="right" className="text-primary font-black text-xs">View All Schedule</Button>
                    </div>
                    <div className="space-y-4">
                        {recentEntries.map((entry, idx) => (
                            <Card key={idx} className="p-6 flex items-center justify-between group border-none shadow-sm hover:translate-x-1 transition-all hover:shadow-md">
                                <div className="flex items-center gap-5">
                                    <div className="w-13 h-13 bg-surface-container rounded-xl flex flex-col items-center justify-center shrink-0 p-2 min-w-[48px]">
                                        <span className="text-[9px] font-black uppercase text-on-surface-variant/50">{entry.date}</span>
                                        <span className="text-xl font-black leading-none text-on-surface">{entry.day}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-black text-on-surface tracking-tight">{entry.name}</h4>
                                        <p className="text-xs text-on-surface-variant flex items-center gap-1 font-medium mt-0.5">
                                            <Icon name="schedule" className="text-sm" /> {entry.time}
                                        </p>
                                    </div>
                                </div>
                                <div className="hidden md:flex flex-col items-end">
                                    <span className="text-sm font-black text-on-surface">{entry.room}</span>
                                    <p className="text-[9px] text-on-surface-variant/40 uppercase tracking-widest font-black">Room</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Badge variant={entry.variant} className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full">{entry.status}</Badge>
                                    <Button variant="ghost" size="icon" icon="edit" className="text-on-surface-variant/30 group-hover:text-primary rounded-xl" />
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Conflict Alerts + Export */}
                <div className="space-y-5">
                    <Card className="p-8 bg-primary text-white border-none shadow-2xl shadow-primary/30">
                        <h3 className="text-xl font-black font-headline mb-3 italic">Conflict Alerts</h3>
                        <p className="text-white/70 text-sm mb-6 font-medium">2 potential room overlap issues found in the current cycle.</p>
                        <div className="space-y-3">
                            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
                                <p className="text-[9px] font-black uppercase text-white/50 mb-1 tracking-widest">Room 102 · Oct 12</p>
                                <p className="text-sm font-black">Bio vs Chem Lab</p>
                            </div>
                        </div>
                        <button className="mt-6 w-full py-3 bg-white text-primary rounded-xl font-black text-sm hover:bg-surface-container-lowest transition-colors shadow-lg">
                            Resolve Conflicts
                        </button>
                    </Card>

                    <Card className="p-6 bg-surface-container-low border-none">
                        <h4 className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant/50 mb-4">Export Schedule</h4>
                        <div className="grid grid-cols-2 gap-3">
                            <button className="p-3 bg-white rounded-xl flex items-center justify-center gap-2 text-xs font-black hover:bg-primary/5 transition-colors shadow-sm">
                                <Icon name="description" className="text-lg text-on-surface-variant" /> PDF
                            </button>
                            <button className="p-3 bg-white rounded-xl flex items-center justify-center gap-2 text-xs font-black hover:bg-primary/5 transition-colors shadow-sm">
                                <Icon name="grid_on" className="text-lg text-on-surface-variant" /> CSV
                            </button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
