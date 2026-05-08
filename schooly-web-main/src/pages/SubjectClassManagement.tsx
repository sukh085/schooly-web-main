import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const classStructure = [
    {
        group: 'High School',
        classes: [
            { id: '10-a', name: 'Grade 10-A', subjects: 24, students: 32, active: true },
            { id: '10-b', name: 'Grade 10-B', subjects: 24, students: 28 },
            { id: '11-science', name: 'Grade 11-Science', subjects: 18, students: 45 },
        ]
    },
    {
        group: 'Middle School',
        classes: [
            { id: '08-a', name: 'Grade 08-A', subjects: 12, students: 30 },
        ]
    }
];

const curriculumData = [
    { title: 'Advanced Physics', type: 'Practical', code: 'PHY-402', group: 'Sciences', icon: 'biotech', variant: 'tertiary' as const },
    { title: 'Calculus II', type: 'Theory', code: 'MTH-301', group: 'Mathematics', icon: 'calculate', variant: 'primary' as const },
    { title: 'Literature & Rhetoric', type: 'Theory', code: 'ENG-110', group: 'Humanities', icon: 'language', variant: 'primary' as const },
    { title: 'Computer Science', type: 'Practical', code: 'CS-205', group: 'Technology', icon: 'code', variant: 'tertiary' as const },
];

export function SubjectClassManagement() {
    return (
        <div className="flex h-full -m-10 overflow-hidden bg-background">
            {/* Left Pane: Class Structure */}
            <aside className="w-80 bg-surface-container-low p-8 overflow-y-auto border-r border-outline-variant/10 shrink-0">
                <div className="mb-8">
                    <h3 className="text-2xl font-extrabold text-on-surface tracking-tight mb-2 font-headline italic">Class Structure</h3>
                    <p className="text-sm text-on-surface-variant font-medium opacity-60">Select a class to manage assigned subjects and groups.</p>
                </div>

                <div className="space-y-8">
                    {classStructure.map((group, gIdx) => (
                        <div key={gIdx}>
                            <label className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em] mb-4 block ml-1">{group.group}</label>
                            <div className="space-y-3">
                                {group.classes.map((cls) => (
                                    <button
                                        key={cls.id}
                                        className={`w-full text-left p-5 rounded-[1.5rem] transition-all duration-300 group relative overflow-hidden ${
                                            cls.active 
                                            ? 'bg-white shadow-xl shadow-primary/10 ring-1 ring-primary/5' 
                                            : 'hover:bg-white/40 border border-transparent hover:border-surface-container'
                                        }`}
                                    >
                                        <div className="flex justify-between items-center relative z-10">
                                            <span className={`font-black text-sm tracking-tight ${cls.active ? 'text-primary' : 'text-on-surface'}`}>
                                                {cls.name}
                                            </span>
                                            <Icon 
                                                name="chevron_right" 
                                                className={`text-sm transition-transform group-hover:translate-x-1 ${cls.active ? 'text-primary' : 'text-on-surface-variant/20'}`} 
                                            />
                                        </div>
                                        <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mt-2 relative z-10">
                                            {cls.subjects} Subjects • {cls.students} Students
                                        </p>
                                        {cls.active && (
                                            <div className="absolute inset-y-0 left-0 w-1 bg-primary"></div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </aside>

            {/* Right Pane: Management Area */}
            <main className="flex-1 bg-surface-container-lowest p-10 overflow-y-auto">
                <div className="max-w-6xl mx-auto space-y-12">
                    <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center gap-3 mb-2">
                                <Badge variant="secondary" className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-secondary-fixed text-on-secondary-fixed-variant border-none">Active View</Badge>
                                <h1 className="text-4xl lg:text-5xl font-black text-on-surface tracking-tighter font-headline italic leading-none">Subjects Management</h1>
                            </div>
                            <p className="text-on-surface-variant font-medium opacity-60 text-lg max-w-2xl leading-relaxed">
                                Define core curriculum subjects, laboratory practicals, and organize them into logical academic groups.
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <Button variant="surface" icon="link" className="rounded-2xl px-8 h-12 text-[10px] font-black uppercase tracking-widest bg-white shadow-sm border border-surface-container text-on-surface">
                                Assign to Class
                            </Button>
                            <Button icon="add" className="rounded-2xl px-10 h-12 text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20">
                                Create New Subject
                            </Button>
                        </div>
                    </header>

                    {/* Bento-style Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card variant="surface" className="p-8 border-none shadow-xl shadow-primary/5 rounded-[2.5rem] bg-surface-container-low/50">
                            <p className="text-on-surface-variant/40 text-[10px] font-black uppercase tracking-widest mb-4">Total Subjects</p>
                            <h4 className="text-5xl font-black text-on-surface font-headline tracking-tighter italic">124</h4>
                        </Card>
                        <Card className="p-8 border-none shadow-xl shadow-tertiary/5 rounded-[2.5rem] bg-tertiary-fixed">
                            <p className="text-on-tertiary-fixed-variant/60 text-[10px] font-black uppercase tracking-widest mb-4">Practical Labs</p>
                            <h4 className="text-5xl font-black text-on-tertiary-fixed-variant font-headline tracking-tighter italic">32</h4>
                        </Card>
                        <Card className="p-8 border-none shadow-xl shadow-secondary/5 rounded-[2.5rem] bg-secondary-fixed">
                            <p className="text-on-secondary-fixed-variant/60 text-[10px] font-black uppercase tracking-widest mb-4">Subject Groups</p>
                            <h4 className="text-5xl font-black text-on-secondary-fixed-variant font-headline tracking-tighter italic">8</h4>
                        </Card>
                    </div>

                    {/* Subject Table Section */}
                    <section className="bg-white rounded-[2.5rem] shadow-xl shadow-primary/5 overflow-hidden">
                        <div className="px-10 py-8 border-b border-surface-container/30 flex flex-wrap items-center justify-between gap-6">
                            <div className="flex items-center gap-6">
                                <h2 className="text-xl font-black text-on-surface font-headline italic">Active Curriculum</h2>
                                <div className="relative group">
                                    <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/20 group-hover:text-primary transition-colors duration-300" />
                                    <Input 
                                        placeholder="Search subjects..." 
                                        className="bg-surface-container-low/30 border-none rounded-xl pl-12 pr-6 h-12 w-72 text-sm font-bold placeholder:text-on-surface-variant/20 focus:ring-2 focus:ring-primary/10 transition-all shadow-inner" 
                                    />
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon" icon="filter_list" className="rounded-xl hover:bg-primary/5 text-on-surface-variant/40" />
                                <Button variant="ghost" size="icon" icon="more_vert" className="rounded-xl hover:bg-primary/5 text-on-surface-variant/40" />
                            </div>
                        </div>

                        <Table 
                            headers={['Subject Name', 'Type', 'Subject Code', 'Group', 'Actions']}
                            className="border-none"
                        >
                            {curriculumData.map((subject, idx) => (
                                <TableRow key={idx} className="group hover:bg-primary/5 transition-all duration-300">
                                    <TableCell className="py-6 px-10">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary shadow-inner group-hover:scale-110 transition-transform duration-300">
                                                <Icon name={subject.icon} className="text-xl" />
                                            </div>
                                            <span className="font-black text-on-surface tracking-tight">{subject.title}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-6 px-6">
                                        <Badge 
                                            variant={subject.variant} 
                                            className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border-none ${
                                                subject.variant === 'tertiary' 
                                                ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant' 
                                                : 'bg-primary-fixed text-on-primary-fixed-variant'
                                            }`}
                                        >
                                            {subject.type}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="py-6 px-6 font-mono text-xs font-black text-on-surface-variant/40 uppercase tracking-widest">
                                        {subject.code}
                                    </TableCell>
                                    <TableCell className="py-6 px-6 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">
                                        {subject.group}
                                    </TableCell>
                                    <TableCell className="py-6 px-10 text-right">
                                        <button className="p-3 rounded-xl text-on-surface-variant/20 hover:text-primary hover:bg-primary/5 transition-all duration-200">
                                            <Icon name="edit" className="text-lg" />
                                        </button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </Table>

                        
                        <div className="bg-surface-container-low/10 px-10 py-4 flex items-center justify-between border-t border-surface-container/30">
                            <div className="flex items-center gap-2 text-[9px] font-black text-on-surface-variant/40 uppercase tracking-widest">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                Last synchronized: Today at 11:24 AM
                            </div>
                            <div className="flex gap-1">
                                <button className="p-2 rounded-lg text-on-surface-variant/20 hover:bg-primary/5 hover:text-primary transition-all shadow-sm">
                                    <Icon name="chevron_left" />
                                </button>
                                <button className="p-2 rounded-lg text-on-surface-variant/20 hover:bg-primary/5 hover:text-primary transition-all shadow-sm">
                                    <Icon name="chevron_right" />
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
