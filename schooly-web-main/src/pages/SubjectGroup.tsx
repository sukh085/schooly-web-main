import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const subjectGroups = [
    { name: 'Grade 10 Science Stream', year: 'Academic Year 2024-25', subjects: ['Physics', 'Chemistry', 'Advanced Calculus'], other: 2, hours: '36.0 hrs', assigned: 'Section A, B, C' },
    { name: 'Grade 8 General', year: 'Standard Foundation', subjects: ['English Lit', 'Geography', 'Social Studies'], hours: '28.5 hrs', assigned: 'Middle School (All)' },
    { name: 'Pre-University Commerce', year: 'Professional Track', subjects: ['Economics', 'Accountancy', 'Business Math'], hours: '40.0 hrs', assigned: 'Senior Years' },
    { name: 'Creative Arts Specialization', year: 'Elective Group', subjects: ['Fine Arts', 'Digital Media', 'Music Theory'], hours: '22.0 hrs', assigned: 'Multi-Grade Elective' },
];

export function SubjectGroup() {
    return (
        <div className="flex-1 flex flex-col gap-10">
            {/* Header */}
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-4">
                <div className="max-w-2xl space-y-4">
                    <nav className="flex items-center gap-2 text-[10px] font-black text-on-surface-variant/30 uppercase tracking-[0.2em] mb-4">
                        <span>Academics</span>
                        <Icon name="chevron_right" className="text-[10px]" />
                        <span className="text-primary/60">Subject Group Configuration</span>
                    </nav>
                    <h1 className="text-5xl font-black text-on-surface tracking-tight font-headline italic leading-none">Subject Groupings</h1>
                    <p className="text-on-surface-variant font-medium opacity-60 text-lg leading-relaxed">
                        Define and manage sets of subjects for specific academic streams and classes.
                        Curate credit hour distributions across the curriculum.
                    </p>
                </div>

                <div className="flex gap-4">
                    <Button variant="surface" icon="filter_list" className="rounded-2xl px-8 h-14 text-xs font-black uppercase tracking-widest bg-white shadow-sm border border-surface-container">Filter</Button>
                    <Button icon="add" className="rounded-2xl px-10 h-14 text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20">New Group</Button>
                </div>
            </header>

            {/* Bento Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Groups', value: '24', trend: '+2 this month', variant: 'surface' },
                    { label: 'Avg. Credits/Group', value: '32', suffix: 'Hours', variant: 'surface' },
                    { label: 'Students Enrolled', value: '1,420', icon: 'trending_up', variant: 'secondary' },
                    { label: 'Completion Rate', value: '98%', trend: 'System-wide', variant: 'tertiary' },
                ].map((stat, idx) => (
                    <Card key={idx} className={`p-8 border-none shadow-xl shadow-primary/5 rounded-[2.5rem] flex flex-col justify-between ${stat.variant === 'secondary' ? 'bg-secondary text-on-secondary' :
                            stat.variant === 'tertiary' ? 'bg-tertiary text-on-tertiary' :
                                'bg-white text-on-surface'
                        }`}>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${idx > 1 ? 'opacity-40' : 'text-on-surface-variant/40'}`}>
                            {stat.label}
                        </span>
                        <div className="flex items-baseline gap-2 mt-6">
                            <span className="text-5xl font-black font-headline tracking-tighter">{stat.value}</span>
                            {stat.trend && <span className={`text-[10px] font-black uppercase tracking-widest ${idx > 1 ? 'opacity-60' : 'text-tertiary'}`}>{stat.trend}</span>}
                            {stat.suffix && <span className="text-[10px] font-black uppercase tracking-widest opacity-40">{stat.suffix}</span>}
                            {stat.icon && <Icon name={stat.icon} className="text-xl opacity-60 ml-auto" />}
                        </div>
                    </Card>
                ))}
            </div>

            {/* Table Section */}
            <Card className="border-none shadow-xl shadow-primary/5 overflow-hidden p-0 bg-white rounded-[2.5rem]">
                <div className="px-10 py-8 flex flex-wrap items-center justify-between gap-6 border-b border-surface-container/30">
                    <div className="flex items-center gap-6">
                        <div className="relative group">
                            <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/20 group-hover:text-primary transition-colors" />
                            <Input placeholder="Search by group name or subject..." className="h-12 w-96 pl-12 rounded-xl bg-surface-container-low/30 border-none font-bold text-sm" />
                        </div>
                        <div className="h-8 w-px bg-surface-container"></div>
                        <div className="flex gap-2">
                            <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 hover:text-primary transition-colors px-4">
                                <Icon name="archive" className="text-lg" />
                                Archive
                            </button>
                            <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 hover:text-error transition-colors px-4">
                                <Icon name="delete" className="text-lg" />
                                Delete
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">
                        <span>Showing 1-5 of 24 groups</span>
                        <div className="flex gap-1">
                            <button className="p-2 rounded-lg hover:bg-primary/5 transition-all opacity-30" disabled>
                                <Icon name="chevron_left" />
                            </button>
                            <button className="p-2 rounded-lg hover:bg-primary/5 transition-all">
                                <Icon name="chevron_right" />
                            </button>
                        </div>
                    </div>
                </div>

                <Table headers={['', 'Group Name', 'Subjects Included', 'Credit Hours', 'Assigned To', 'Actions']}>
                    {subjectGroups.map((group, idx) => (
                        <TableRow key={idx} className="hover:bg-primary/5 transition-colors group">
                            <TableCell className="px-10 py-6">
                                <input type="checkbox" className="rounded-lg border-surface-container text-primary focus:ring-primary/20 h-5 w-5" />
                            </TableCell>
                            <TableCell className="px-6 py-6 font-black text-on-surface">
                                <div className="space-y-0.5">
                                    <p className="text-base font-black text-on-surface leading-tight">{group.name}</p>
                                    <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">{group.year}</p>
                                </div>
                            </TableCell>
                            <TableCell className="px-6 py-6">
                                <div className="flex flex-wrap gap-2">
                                    {group.subjects.map((s, sIdx) => (
                                        <Badge key={sIdx} variant="surface" className="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-primary/5 text-primary border-none">{s}</Badge>
                                    ))}
                                    {group.other && (
                                        <Badge variant="surface" className="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-surface-container text-on-surface-variant border-none">+{group.other} more</Badge>
                                    )}
                                </div>
                            </TableCell>
                            <TableCell className="px-6 py-6">
                                <div className="flex items-center gap-2 text-primary">
                                    <Icon name="schedule" className="text-sm" />
                                    <span className="font-black text-sm tracking-tight">{group.hours}</span>
                                </div>
                            </TableCell>
                            <TableCell className="px-6 py-6 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">
                                {group.assigned}
                            </TableCell>
                            <TableCell className="px-10 py-6 text-right">
                                <div className="flex items-center justify-end gap-1">
                                    <button className="p-3 rounded-xl text-on-surface-variant/20 hover:text-primary hover:bg-primary/5 transition-all">
                                        <Icon name="edit" />
                                    </button>
                                    <button className="p-3 rounded-xl text-on-surface-variant/20 hover:text-primary hover:bg-primary/5 transition-all">
                                        <Icon name="more_vert" />
                                    </button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </Table>

                <div className="bg-surface-container-low/30 px-10 py-4 flex items-center gap-6 text-[9px] font-black uppercase tracking-widest text-on-surface-variant/30">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                        <span>All systems operational</span>
                    </div>
                    <span className="opacity-20 flex-shrink-0">|</span>
                    <span>Last synchronized: Today at 09:42 AM</span>
                    <span className="opacity-20 flex-shrink-0 ml-auto">|</span>
                    <div className="flex items-center gap-2 text-primary/40">
                        <Icon name="verified_user" className="text-sm" />
                        <span>Audited by System Administrator</span>
                    </div>
                </div>
            </Card>

            {/* FAB */}
            <div className="fixed bottom-12 right-12 z-50">
                <button className="h-20 w-20 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group overflow-hidden">
                    <Icon name="auto_awesome" className="text-4xl group-hover:rotate-12 transition-transform" />
                    <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                </button>
            </div>
        </div>
    );
}
