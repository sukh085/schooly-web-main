import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const classes = [
    { name: 'Grade 10-A', subjects: 24, students: 32, group: 'High School' },
    { name: 'Grade 10-B', subjects: 24, students: 28, group: 'High School' },
    { name: 'Grade 11-Science', subjects: 18, students: 45, group: 'High School' },
    { name: 'Grade 08-A', subjects: 12, students: 30, group: 'Middle School' },
];

const activeCurriculum = [
    { name: 'Advanced Physics', type: 'Practical', code: 'PHY-402', group: 'Sciences', icon: 'biotech', variant: 'tertiary' as const },
    { name: 'Calculus II', type: 'Theory', code: 'MTH-301', group: 'Mathematics', icon: 'calculate', variant: 'primary' as const },
    { name: 'Literature & Rhetoric', type: 'Theory', code: 'ENG-110', group: 'Humanities', icon: 'language', variant: 'primary' as const },
    { name: 'Computer Science', type: 'Practical', code: 'CS-205', group: 'Technology', icon: 'code', variant: 'tertiary' as const },
];

export function SubjectManagement() {
    return (
        <div className="flex h-full -m-8 overflow-hidden">
            {/* Left Pane: Class Structure */}
            <aside className="w-80 bg-surface-container-low p-8 overflow-y-auto border-r border-outline-variant/10 shrink-0">
                <div className="mb-8">
                    <h3 className="text-2xl font-extrabold text-on-surface tracking-tight mb-2 font-headline">Class Structure</h3>
                    <p className="text-sm text-on-surface-variant">Select a class to manage assigned subjects and groups.</p>
                </div>
                <div className="space-y-8">
                    {['High School', 'Middle School'].map((group) => (
                        <div key={group} className="space-y-3">
                            <label className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest block ml-1">{group}</label>
                            <div className="space-y-3">
                                {classes.filter(c => c.group === group).map((c, idx) => (
                                    <button key={idx} className={`w-full text-left p-4 rounded-xl transition-all group ${idx === 0 && group === 'High School' ? 'bg-white shadow-sm ring-1 ring-primary/10' : 'hover:bg-white/50'}`}>
                                        <div className="flex justify-between items-center mb-1">
                                            <span className={`font-bold text-sm ${idx === 0 && group === 'High School' ? 'text-primary' : 'text-on-surface'}`}>{c.name}</span>
                                            <Icon name="chevron_right" className={`text-sm ${idx === 0 && group === 'High School' ? 'text-primary' : 'text-on-surface-variant/40'}`} />
                                        </div>
                                        <p className="text-[10px] text-on-surface-variant">{c.subjects} Subjects • {c.students} Students</p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </aside>

            {/* Right Pane: Management Area */}
            <main className="flex-1 bg-white p-10 overflow-y-auto">
                <div className="max-w-5xl mx-auto space-y-10">
                    <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <Badge variant="secondary">Active View</Badge>
                                <h1 className="text-4xl font-extrabold text-on-surface tracking-tighter font-headline">Subjects Management</h1>
                            </div>
                            <p className="text-on-surface-variant max-w-lg">Define core curriculum subjects, laboratory practicals, and organize them into logical academic groups.</p>
                        </div>
                        <div className="flex gap-3">
                            <Button variant="surface" icon="link" size="sm">Assign to Class</Button>
                            <Button icon="add" size="sm">Create New Subject</Button>
                        </div>
                    </header>

                    {/* Bento-style Stats */}
                    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card variant="surface" className="p-6 border-none">
                            <p className="text-on-surface-variant text-xs font-bold uppercase tracking-wider mb-1">Total Subjects</p>
                            <h4 className="text-3xl font-black text-on-surface">124</h4>
                        </Card>
                        <Card className="p-6 border-none bg-tertiary/10">
                            <p className="text-tertiary text-xs font-bold uppercase tracking-wider mb-1">Practical Labs</p>
                            <h4 className="text-3xl font-black text-tertiary">32</h4>
                        </Card>
                        <Card className="p-6 border-none bg-secondary/10">
                            <p className="text-secondary text-xs font-bold uppercase tracking-wider mb-1">Subject Groups</p>
                            <h4 className="text-3xl font-black text-secondary">8</h4>
                        </Card>
                    </section>

                    {/* Subject Table Section */}
                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <h2 className="text-xl font-bold text-on-surface font-headline">Active Curriculum</h2>
                                <Input icon="search" placeholder="Search subjects..." className="w-64" />
                            </div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon" icon="filter_list" />
                                <Button variant="ghost" size="icon" icon="more_vert" />
                            </div>
                        </div>

                        <Table headers={['Subject Name', 'Type', 'Subject Code', 'Group', 'Actions']}>
                            {activeCurriculum.map((subject, idx) => (
                                <TableRow key={idx}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 bg-primary/5 rounded-lg flex items-center justify-center text-primary">
                                                <Icon name={subject.icon} />
                                            </div>
                                            <span className="font-bold text-on-surface">{subject.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={subject.variant}>{subject.type}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <code className="text-xs font-mono text-on-surface-variant">{subject.code}</code>
                                    </TableCell>
                                    <TableCell className="text-sm text-on-surface-variant">{subject.group}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" icon="edit" />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </Table>
                    </section>
                </div>
            </main>
        </div>
    );
}
