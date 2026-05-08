import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

const calendarDays = [
    { day: 28, opacity: 0.3 }, { day: 29, opacity: 0.3 }, { day: 30, opacity: 0.3 },
    { day: 1, exams: [{ name: 'Advanced Biology', type: 'primary' }] },
    { day: 2 },
    { day: 3, exams: [{ name: 'World History', type: 'secondary' }] },
    { day: 4, opacity: 0.3 },
    { day: 5 },
    { day: 6, exams: [{ name: 'Calculus BC', type: 'tertiary' }, { name: 'Lab Theory', type: 'primary' }], active: true },
    { day: 7 },
    { day: 8 },
    { day: 9, exams: [{ name: 'Sociology', type: 'secondary' }] },
    { day: 10 },
    { day: 11, opacity: 0.3 },
];

export function ExamSchedule() {
    return (
        <div className="space-y-10">
            {/* Header Section */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <nav className="flex items-center gap-2 text-on-surface-variant text-xs mb-2">
                        <span>Examination</span>
                        <Icon name="chevron_right" className="text-xs" />
                        <span className="text-on-surface font-semibold">Exam Cycles</span>
                    </nav>
                    <h1 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">Term 1 Finals</h1>
                    <p className="text-on-surface-variant mt-1">Manage scheduling, invigilation, and venues for the Autumn cycle.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex bg-surface-container rounded-full p-1.5 shadow-inner">
                        <Button variant="surface" size="sm" icon="calendar_month" className="bg-white text-primary shadow-sm">Calendar</Button>
                        <Button variant="ghost" size="sm" icon="list_alt">Table</Button>
                    </div>
                    <Button variant="ghost" size="icon" icon="more_vert" />
                </div>
            </header>

            {/* KPI Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-8 flex flex-col justify-between relative overflow-hidden group border-none shadow-sm shadow-primary/5">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
                    <div className="relative z-10">
                        <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                            <Icon name="description" />
                        </div>
                        <h3 className="text-on-surface-variant text-sm font-medium uppercase tracking-wider">Total Exams</h3>
                        <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-4xl font-extrabold font-headline">42</span>
                            <span className="text-tertiary font-bold text-sm">+3 from last term</span>
                        </div>
                    </div>
                </Card>

                <Card className="p-8 flex flex-col justify-between relative overflow-hidden group border-none shadow-sm shadow-primary/5">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
                    <div className="relative z-10">
                        <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-lg flex items-center justify-center mb-4">
                            <Icon name="group_add" />
                        </div>
                        <h3 className="text-on-surface-variant text-sm font-medium uppercase tracking-wider">Students Scheduled</h3>
                        <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-4xl font-extrabold font-headline">1,280</span>
                            <span className="text-on-surface-variant/60 font-medium text-sm">98.2% Total</span>
                        </div>
                    </div>
                </Card>

                <Card className="p-8 flex flex-col justify-between relative overflow-hidden group border-2 border-primary/10 shadow-sm">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-error/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
                    <div className="relative z-10">
                        <div className="w-10 h-10 bg-error/10 text-error rounded-lg flex items-center justify-center mb-4">
                            <Icon name="event_busy" />
                        </div>
                        <h3 className="text-on-surface-variant text-sm font-medium uppercase tracking-wider">Upcoming Deadlines</h3>
                        <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-4xl font-extrabold font-headline text-error">03</span>
                            <span className="text-error font-bold text-sm">Due in 48h</span>
                        </div>
                    </div>
                </Card>
            </section>

            {/* Main View (Calendar View) */}
            <Card className="p-10 border-none shadow-sm">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-6">
                        <h2 className="text-2xl font-bold font-headline">October 2024</h2>
                        <div className="flex gap-2">
                            <Button variant="surface" size="icon" icon="chevron_left" className="h-10 w-10 min-w-0" />
                            <Button variant="surface" size="icon" icon="chevron_right" className="h-10 w-10 min-w-0" />
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                            <span className="w-3 h-3 rounded-full bg-primary"></span> Core Science
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                            <span className="w-3 h-3 rounded-full bg-secondary"></span> Humanities
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                            <span className="w-3 h-3 rounded-full bg-tertiary"></span> Mathematics
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-4">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                        <div key={day} className="text-center text-on-surface-variant/40 text-[10px] font-bold uppercase tracking-widest pb-4">{day}</div>
                    ))}
                    {calendarDays.map((d, idx) => (
                        <div
                            key={idx}
                            className={`min-h-[120px] rounded-xl p-3 border-2 transition-all ${d.opacity ? 'bg-surface-container-low/30 border-transparent opacity-30' : d.active ? 'bg-white border-primary shadow-lg ring-4 ring-primary/5' : 'bg-white border-surface-container hover:border-primary/20'}`}
                        >
                            <span className="text-sm font-bold text-on-surface">{d.day}</span>
                            <div className="mt-2 space-y-1">
                                {d.exams?.map((e, ei) => (
                                    <div key={ei} className={`p-1.5 rounded-lg text-[10px] font-bold border-l-4 truncate ${e.type === 'primary' ? 'bg-primary/5 text-primary border-primary' : e.type === 'secondary' ? 'bg-secondary/5 text-secondary border-secondary' : 'bg-tertiary/5 text-tertiary border-tertiary'}`}>
                                        {e.name}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Quick Actions & Recent Entries */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                <div className="lg:col-span-3 space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold font-headline text-on-surface">Recent Entries</h3>
                        <Button variant="ghost" size="sm" icon="chevron_right" iconPosition="right">View All Schedule</Button>
                    </div>
                    <div className="space-y-4">
                        {[
                            { name: 'Modern Literature Analysis', date: 'Oct 12', time: '09:00 AM - 11:30 AM', room: 'Main Hall A', status: 'Confirmed', variant: 'tertiary' as const },
                            { name: 'Microeconomics Foundations', date: 'Oct 14', time: '01:00 PM - 03:00 PM', room: 'Exam Room 302', status: 'In Review', variant: 'secondary' as const },
                        ].map((entry, idx) => (
                            <Card key={idx} className="p-6 flex items-center justify-between group border-none shadow-sm hover:translate-x-1 transition-all">
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-surface-container rounded-lg flex flex-col items-center justify-center shrink-0">
                                        <span className="text-[10px] font-bold uppercase text-on-surface-variant">{entry.date.split(' ')[0]}</span>
                                        <span className="text-lg font-extrabold leading-none text-on-surface">{entry.date.split(' ')[1]}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-on-surface">{entry.name}</h4>
                                        <p className="text-xs text-on-surface-variant flex items-center gap-1">
                                            <Icon name="schedule" className="text-sm" /> {entry.time}
                                        </p>
                                    </div>
                                </div>
                                <div className="hidden md:flex flex-col items-center">
                                    <span className="text-sm font-semibold text-on-surface">{entry.room}</span>
                                    <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Room</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Badge variant={entry.variant}>{entry.status}</Badge>
                                    <Button variant="ghost" size="icon" icon="edit" className="text-on-surface-variant group-hover:text-primary" />
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <Card className="p-8 bg-primary text-white border-none shadow-xl shadow-primary/20">
                        <h3 className="text-xl font-bold font-headline mb-4">Conflict Alerts</h3>
                        <p className="text-white/70 text-sm mb-6">Scholar Slate found 2 potential overlaps in your current room assignments.</p>
                        <div className="space-y-3">
                            <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
                                <p className="text-[10px] font-bold uppercase text-white/50 mb-1">Room 102 Oct 12</p>
                                <p className="text-sm font-bold">Bio vs Chem Lab</p>
                            </div>
                        </div>
                        <Button variant="surface" className="w-full mt-8 bg-white text-primary border-none hover:bg-surface-container-lowest">Resolve Conflicts</Button>
                    </Card>

                    <Card className="p-6 bg-surface-container-low border-none">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4 ml-1">Export Schedule</h4>
                        <div className="grid grid-cols-2 gap-3">
                            <Button variant="surface" className="bg-white text-xs border-none" icon="description">PDF</Button>
                            <Button variant="surface" className="bg-white text-xs border-none" icon="grid_on">CSV</Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
