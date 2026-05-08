import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const activeAssignments = [
    {
        title: 'Thermodynamics Lab Report',
        course: 'Physics 101',
        due: 'Oct 24, 2023',
        submissions: 18,
        total: 24,
        variant: 'secondary' as const,
    },
    {
        title: 'Quadratic Equations Quiz',
        course: 'Math Honors',
        due: 'Oct 26, 2023',
        submissions: 5,
        total: 22,
        variant: 'tertiary' as const,
    },
    {
        title: 'Sorting Algorithms Project',
        course: 'CompSci A',
        due: 'Nov 02, 2023',
        submissions: 21,
        total: 21,
        variant: 'primary' as const,
    },
];

const recentSubmissions = [
    { name: 'Jane Doe', details: 'Physics 101 • Lab_Report_Final.pdf', time: '2 mins ago', initial: 'JD', variant: 'primary' as const },
    { name: 'Marcus Smith', details: 'Math Honors • Equation_Set_A.jpg', time: '15 mins ago', initial: 'MS', variant: 'secondary' as const },
    { name: 'Alice Lind', details: 'CompSci • Sorting_App_v1.zip', time: '42 mins ago', initial: 'AL', variant: 'tertiary' as const },
    { name: 'Robert King', details: 'Physics 101 • Draft_Thermodynamics.docx', time: '1 hour ago', initial: 'RK', variant: 'primary' as const },
];

export function AssignmentHub() {
    return (
        <div className="space-y-10">
            {/* Header & Filters */}
            <header className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-on-surface tracking-tight mb-2">Assignment Hub</h1>
                        <p className="text-on-surface-variant font-medium">Manage your curriculum and track student progress in real-time.</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Button variant="surface" icon="filter_list" size="sm" className="bg-surface-container-high">Filters</Button>
                        <Input icon="search" placeholder="Search assignments..." className="w-64" />
                    </div>
                </div>

                {/* Quick Filter Pills */}
                <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                    <Button size="sm" className="rounded-full px-6 whitespace-nowrap">All Classes</Button>
                    <Button variant="surface" size="sm" className="rounded-full px-6 whitespace-nowrap bg-white border-slate-100">Physics 101</Button>
                    <Button variant="surface" size="sm" className="rounded-full px-6 whitespace-nowrap bg-white border-slate-100">Advanced Algebra</Button>
                    <Button variant="surface" size="sm" className="rounded-full px-6 whitespace-nowrap bg-white border-slate-100">General Science</Button>
                    <Button variant="surface" size="sm" className="rounded-full px-6 whitespace-nowrap bg-white border-slate-100">Applied Calculus</Button>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-8">
                {/* Assignments Section */}
                <div className="col-span-12 lg:col-span-8 space-y-6">
                    <div className="flex justify-between items-center px-2">
                        <h2 className="text-xl font-extrabold text-on-surface font-headline">Active Assignments</h2>
                        <Button variant="ghost" size="sm" icon="arrow_forward" iconPosition="right">View Archive</Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {activeAssignments.map((assignment, idx) => (
                            <Card key={idx} className="p-6 group cursor-pointer border-slate-100/50 hover:shadow-md transition-all">
                                <div className="flex justify-between items-start mb-6">
                                    <Badge variant={assignment.variant}>{assignment.course}</Badge>
                                    <Button variant="ghost" size="icon" icon="more_vert" className="text-on-surface-variant/40 hover:text-primary" />
                                </div>
                                <h3 className="text-lg font-bold text-on-surface mb-2 group-hover:text-primary transition-colors font-headline">{assignment.title}</h3>
                                <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-6">
                                    <Icon name="calendar_today" className="text-sm" />
                                    <span>Due: {assignment.due}</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                                        <span className="text-on-surface-variant">Submission Progress</span>
                                        <span className="text-primary">{assignment.submissions}/{assignment.total}</span>
                                    </div>
                                    <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all ${assignment.submissions === assignment.total ? 'bg-tertiary' : 'bg-primary'}`}
                                            style={{ width: `${(assignment.submissions / assignment.total) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                        {/* Create New Assignment Placeholder */}
                        <div className="border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-8 hover:bg-slate-50 transition-all cursor-pointer group">
                            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4 group-hover:scale-110 transition-transform">
                                <Icon name="add" className="text-3xl" />
                            </div>
                            <span className="font-bold text-slate-500 uppercase text-[10px] tracking-widest">New Assignment</span>
                        </div>
                    </div>
                </div>

                {/* Sidebar Section */}
                <div className="col-span-12 lg:col-span-4 space-y-8">
                    <div className="space-y-6">
                        <h2 className="text-xl font-extrabold text-on-surface font-headline px-2">Recent Submissions</h2>
                        <Card className="border-slate-100 overflow-hidden shadow-sm p-0">
                            <div className="divide-y divide-slate-50">
                                {recentSubmissions.map((sub, idx) => (
                                    <div key={idx} className="p-5 hover:bg-slate-50 transition-colors flex items-start gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${idx % 3 === 0 ? 'bg-primary/10 text-primary' : idx % 3 === 1 ? 'bg-secondary/10 text-secondary' : 'bg-tertiary/10 text-tertiary'}`}>
                                            <span className="font-bold text-xs">{sub.initial}</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-on-surface truncate">{sub.name}</p>
                                            <p className="text-[10px] text-on-surface-variant mb-2 truncate">{sub.details}</p>
                                            <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
                                                <Icon name="schedule" className="text-[12px]" /> {sub.time}
                                            </span>
                                        </div>
                                        <Button variant="ghost" size="icon" icon="download" className="text-slate-400 hover:text-primary" />
                                    </div>
                                ))}
                            </div>
                            <Button variant="ghost" className="w-full py-4 bg-slate-50/50 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/5 rounded-none">
                                View All Submissions
                            </Button>
                        </Card>
                    </div>

                    {/* Quick Stats */}
                    <Card className="bg-primary p-6 text-white border-none shadow-xl shadow-primary/20 relative overflow-hidden group">
                        <div className="relative z-10">
                            <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-70 mb-4">Weekly Engagement</h3>
                            <div className="flex items-end gap-2 mb-2">
                                <span className="text-4xl font-black font-headline">88%</span>
                                <span className="text-xs font-bold bg-white/20 px-2 py-0.5 rounded-full mb-1">+4%</span>
                            </div>
                            <p className="text-xs font-medium opacity-80">Students on track with submissions</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
                        <div className="absolute -left-4 -top-4 w-24 h-24 bg-secondary/20 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700"></div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
