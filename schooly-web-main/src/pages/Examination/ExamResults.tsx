import { useState } from 'react';
import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

const gradePerformance = [
    { class: '12A', name: 'Grade 12 - Mathematics A', teacher: 'Prof. Alan Turing', avg: '88%', highest: '99%', status: 'Distinction', variant: 'tertiary' as const },
    { class: '11B', name: 'Grade 11 - Advanced Physics', teacher: 'Dr. Marie Curie', avg: '74%', highest: '92%', status: 'Pass', variant: 'secondary' as const },
    { class: '10C', name: 'Grade 10 - World History', teacher: 'Ms. Maya Angelou', avg: '52%', highest: '81%', status: 'Needs Review', variant: 'error' as const },
    { class: '12B', name: 'Grade 12 - Literature', teacher: 'Dr. Chinua Achebe', avg: '81%', highest: '96%', status: 'Distinction', variant: 'tertiary' as const },
];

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

const scheduleEntries = [
    { name: 'Modern Literature Analysis', date: 'Oct', day: '12', time: '09:00 AM – 11:30 AM', room: 'Main Hall A', status: 'Confirmed', variant: 'tertiary' as const },
    { name: 'Microeconomics Foundations', date: 'Oct', day: '14', time: '01:00 PM – 03:00 PM', room: 'Exam Room 302', status: 'In Review', variant: 'secondary' as const },
];

const typeStyles: Record<string, string> = {
    primary: 'bg-primary/5 text-primary border-primary',
    secondary: 'bg-secondary/5 text-secondary border-secondary',
    tertiary: 'bg-tertiary/5 text-tertiary border-tertiary',
};

export function ExamResults() {
    const [activeTab, setActiveTab] = useState<'performance' | 'schedule'>('performance');

    return (
        <div className="space-y-10">
            {/* Shared Header */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-headline italic">Examination Hub</h1>
                    <p className="text-on-surface-variant text-lg font-medium opacity-70">Analytics and scheduling for Mid-Term Examination 2024.</p>
                </div>
                <div className="flex gap-4">
                    {activeTab === 'performance' ? (
                        <>
                            <Button variant="surface" icon="download">Export PDF</Button>
                            <Button>Configure Grading</Button>
                        </>
                    ) : (
                        <>
                            <Button variant="surface" icon="description">PDF</Button>
                            <Button variant="surface" icon="grid_on">CSV</Button>
                            <Button icon="add">New Entry</Button>
                        </>
                    )}
                </div>
            </header>

            {/* Tab Switcher */}
            <div className="flex items-center gap-1 bg-surface-container-low p-1.5 rounded-2xl w-fit shadow-inner">
                {[
                    { key: 'performance', label: 'Performance Analytics', icon: 'analytics' },
                    { key: 'schedule', label: 'Cycle Schedule', icon: 'calendar_month' },
                ].map((tab) => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key as 'performance' | 'schedule')}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-black transition-all duration-300 ${
                            activeTab === tab.key
                                ? 'bg-white text-primary shadow-md shadow-primary/5 scale-[1.02]'
                                : 'text-on-surface-variant/60 hover:text-on-surface hover:bg-white/50'
                        }`}
                    >
                        <Icon name={tab.icon} className="text-base" fill={activeTab === tab.key} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* ============= TAB: PERFORMANCE ANALYTICS ============= */}
            {activeTab === 'performance' && (
                <>
                    {/* KPI Section */}
                    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card className="p-8 flex flex-col justify-between relative overflow-hidden group">
                            <div className="z-10">
                                <p className="text-on-surface-variant font-medium mb-1">Average Grade</p>
                                <h3 className="text-5xl font-extrabold text-primary">84.2%</h3>
                                <p className="text-tertiary font-bold text-sm mt-4 flex items-center gap-1">
                                    <Icon name="trending_up" className="text-sm" /> +3.4% from last term
                                </p>
                            </div>
                            <Icon name="grade" className="absolute -right-4 -bottom-4 text-9xl opacity-5 group-hover:scale-110 transition-transform duration-700" />
                        </Card>

                        <Card className="p-8 flex flex-col justify-between relative overflow-hidden group border-l-4 border-tertiary">
                            <div className="z-10">
                                <p className="text-on-surface-variant font-medium mb-1">Pass %</p>
                                <h3 className="text-5xl font-extrabold text-on-surface">96.8%</h3>
                                <div className="w-full bg-surface-container h-2 rounded-full mt-6">
                                    <div className="bg-tertiary h-full rounded-full" style={{ width: '96.8%' }} />
                                </div>
                            </div>
                            <Icon name="check_circle" className="absolute -right-4 -bottom-4 text-9xl opacity-5 group-hover:scale-110 transition-transform duration-700" />
                        </Card>

                        <Card className="p-8 bg-primary-container flex flex-col justify-between relative overflow-hidden group border-none">
                            <div className="z-10 text-on-primary-container">
                                <p className="font-medium mb-1 opacity-80">Top Performing Grade</p>
                                <h3 className="text-5xl font-extrabold">Grade 11-B</h3>
                                <p className="font-bold text-sm mt-4">91.4% Avg Score</p>
                            </div>
                            <Icon name="workspace_premium" className="absolute -right-4 -bottom-4 text-9xl text-white opacity-20 group-hover:rotate-12 transition-transform duration-700" />
                        </Card>
                    </section>

                    {/* Main Content & Sidebar */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        {/* Performance Table */}
                        <div className="lg:col-span-8 space-y-6">
                            <Card variant="surface" className="p-6 border-none">
                                <div className="flex justify-between items-center mb-8">
                                    <h2 className="text-2xl font-bold text-on-surface font-headline">Grade-wise Performance</h2>
                                    <Button variant="ghost" size="sm" icon="chevron_right" iconPosition="right">View All</Button>
                                </div>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-5 px-6 py-3 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                                        <div className="col-span-2">Class Name</div>
                                        <div className="text-center">Avg Score</div>
                                        <div className="text-center">Highest</div>
                                        <div className="text-right">Status</div>
                                    </div>
                                    {gradePerformance.map((item, idx) => (
                                        <div key={idx} className="grid grid-cols-5 items-center px-6 py-6 bg-white rounded-xl hover:bg-surface-container-high transition-colors shadow-sm border border-outline-variant/10">
                                            <div className="col-span-2 flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">{item.class}</div>
                                                <div>
                                                    <p className="font-bold text-on-surface text-sm">{item.name}</p>
                                                    <p className="text-[10px] text-on-surface-variant">{item.teacher}</p>
                                                </div>
                                            </div>
                                            <div className="text-center font-bold text-on-surface">{item.avg}</div>
                                            <div className="text-center font-medium text-on-surface-variant text-sm">{item.highest}</div>
                                            <div className="text-right"><Badge variant={item.variant}>{item.status}</Badge></div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </div>

                        {/* Grade Distribution */}
                        <div className="lg:col-span-4">
                            <Card className="p-8 sticky top-24">
                                <h3 className="text-xl font-bold text-on-surface mb-6 font-headline">Grade Distribution</h3>
                                <div className="space-y-8">
                                    {[
                                        { label: 'A+ (90-100)', count: 24, percent: 45 },
                                        { label: 'A (80-89)', count: 48, percent: 75 },
                                        { label: 'B (70-79)', count: 32, percent: 60 },
                                        { label: 'C (60-69)', count: 12, percent: 25 },
                                    ].map((g) => (
                                        <div key={g.label}>
                                            <div className="flex justify-between text-sm font-bold mb-2">
                                                <span className="text-on-surface">{g.label}</span>
                                                <span className="text-primary">{g.count} Students</span>
                                            </div>
                                            <div className="w-full bg-surface-container h-3 rounded-full overflow-hidden">
                                                <div className="bg-primary h-full rounded-full transition-all duration-700" style={{ width: `${g.percent}%` }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-8 mt-8 border-t border-outline-variant/20">
                                    <h4 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-4">Quick Insights</h4>
                                    <ul className="space-y-4">
                                        <li className="flex items-start gap-3">
                                            <Icon name="check_circle" className="text-tertiary" />
                                            <p className="text-xs text-on-surface-variant">72% of students improved compared to the previous assessment.</p>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <Icon name="info" className="text-secondary" />
                                            <p className="text-xs text-on-surface-variant">Humanities shows 12% higher engagement than STEM subjects.</p>
                                        </li>
                                    </ul>
                                </div>
                            </Card>
                        </div>
                    </div>

                    {/* Lookup & Filters */}
                    <Card className="p-8 border-none bg-white shadow-lg shadow-primary/5">
                        <div className="flex flex-col md:flex-row gap-8 items-end">
                            <div className="flex-1 space-y-2">
                                <h3 className="text-lg font-bold text-on-surface font-headline">Student Result Lookup</h3>
                                <Input icon="search" placeholder="Search by name or student ID..." />
                            </div>
                            <div className="flex flex-wrap gap-4 items-end">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">Grade</label>
                                    <select className="bg-surface-container-low border-none rounded-md py-3 px-6 text-sm font-semibold focus:ring-2 focus:ring-primary outline-none min-w-[120px]">
                                        <option>All Grades</option>
                                        <option>Grade 10</option>
                                        <option>Grade 11</option>
                                        <option>Grade 12</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">Performance</label>
                                    <select className="bg-surface-container-low border-none rounded-md py-3 px-6 text-sm font-semibold focus:ring-2 focus:ring-primary outline-none">
                                        <option>Any Performance</option>
                                        <option>Above 90%</option>
                                        <option>Above 75%</option>
                                        <option>Below 40%</option>
                                    </select>
                                </div>
                                <Button className="h-[46px] px-8">Apply Filters</Button>
                            </div>
                        </div>
                    </Card>
                </>
            )}

            {/* ============= TAB: CYCLE SCHEDULE ============= */}
            {activeTab === 'schedule' && (
                <>
                    {/* Schedule KPIs */}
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

                    {/* Calendar Grid */}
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
                                    className={`min-h-[110px] rounded-2xl p-3 border-2 transition-all duration-300 cursor-pointer ${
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
                                        <span className={`text-sm font-black ${d.active ? 'text-primary' : 'text-on-surface'}`}>{d.day}</span>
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

                    {/* Recent Entries & Conflict Alerts */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        <div className="lg:col-span-3 space-y-5">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-black font-headline italic">Recent Entries</h3>
                                <Button variant="ghost" size="sm" icon="chevron_right" iconPosition="right" className="text-primary font-black text-xs">View All Schedule</Button>
                            </div>
                            <div className="space-y-4">
                                {scheduleEntries.map((entry, idx) => (
                                    <Card key={idx} className="p-6 flex items-center justify-between group border-none shadow-sm hover:translate-x-1 transition-all hover:shadow-md">
                                        <div className="flex items-center gap-5">
                                            <div className="min-w-[48px] h-12 bg-surface-container rounded-xl flex flex-col items-center justify-center shrink-0 p-2">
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
                </>
            )}
        </div>
    );
}
