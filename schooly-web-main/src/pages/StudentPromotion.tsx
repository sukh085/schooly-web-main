import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const students = [
    { name: 'Julian Harper', id: '#STU-20412', gpa: '3.8 / 4.0', attendance: '96%', status: 'Pass', variant: 'tertiary' as const, initials: 'JH' },
    { name: 'Sofia Chen', id: '#STU-20455', gpa: '2.1 / 4.0', attendance: '72%', status: 'Needs Review', variant: 'error' as const, initials: 'SC' },
];

export function StudentPromotion() {
    return (
        <div className="space-y-10 max-w-6xl mx-auto">
            {/* Page Header & Stepper */}
            <header className="space-y-8">
                <div>
                    <h1 className="text-4xl font-black text-on-surface tracking-tight font-headline">Promote Students</h1>
                    <p className="text-on-surface-variant mt-2 text-lg font-medium leading-relaxed max-w-2xl">
                        Effortlessly manage end-of-term promotions. Select classes, review academic performance, and confirm the transition to the next grade.
                    </p>
                </div>

                {/* Stepper */}
                <div className="flex items-center justify-between relative py-6">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-surface-container -translate-y-1/2 z-0"></div>
                    {[
                        { label: 'Select Classes', icon: 'filter_list', active: true },
                        { label: 'Student List', icon: 'group' },
                        { label: 'Review & Confirm', icon: 'fact_check' },
                    ].map((step, idx) => (
                        <div key={idx} className="relative z-10 flex flex-col items-center gap-3 bg-background px-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-sm ${step.active ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-110' : 'bg-surface-container text-on-surface-variant/40 border-2 border-white'}`}>
                                <Icon name={step.icon} />
                            </div>
                            <span className={`text-xs font-black uppercase tracking-widest ${step.active ? 'text-primary' : 'text-on-surface-variant/40'}`}>{step.label}</span>
                        </div>
                    ))}
                </div>
            </header>

            {/* Main Form Area */}
            <div className="grid grid-cols-12 gap-8">
                {/* Left Panel: Configuration */}
                <div className="col-span-12 lg:col-span-8 space-y-8">
                    <Card className="p-8 border-none shadow-sm space-y-8 bg-white">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-6 bg-primary rounded-full shadow-sm"></div>
                            <h3 className="text-xl font-bold font-headline">Academic Transition</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                { label: 'From Academic Year (Current)', value: '2023 - 2024', locked: true, hint: 'Current active session' },
                                { label: 'To Academic Year', value: '2024 - 2025', type: 'select', options: ['2024 - 2025', '2025 - 2026'] },
                                { label: 'From Class (Current)', value: 'Select Class', type: 'select', options: ['Select Class', 'Grade 9-A', 'Grade 9-B', 'Grade 10-A'] },
                                { label: 'To Class (Destination)', value: 'Select Class', type: 'select', options: ['Select Class', 'Grade 10-A', 'Grade 10-B', 'Grade 11-A'] },
                            ].map((field, idx) => (
                                <div key={idx} className="space-y-3">
                                    <label className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest ml-1">{field.label}</label>
                                    {field.type === 'select' ? (
                                        <select className="w-full bg-surface-container-low/50 border-none rounded-xl py-4 px-6 text-sm font-bold text-on-surface focus:ring-2 focus:ring-primary/20 outline-none shadow-inner">
                                            {field.options?.map(opt => <option key={opt}>{opt}</option>)}
                                        </select>
                                    ) : (
                                        <div className="bg-surface-container-low/30 p-4 px-6 rounded-xl flex items-center justify-between border border-surface-container shadow-inner">
                                            <span className="font-bold text-on-surface text-sm">{field.value}</span>
                                            {field.locked && <Icon name="lock" className="text-on-surface-variant/20 text-sm" />}
                                        </div>
                                    )}
                                    {field.hint && <p className="text-[10px] text-on-surface-variant/30 italic font-medium ml-1">{field.hint}</p>}
                                </div>
                            ))}
                        </div>

                        <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10 flex items-start gap-4">
                            <Icon name="info" className="text-primary text-xl" />
                            <div className="space-y-1">
                                <p className="text-sm font-black text-primary uppercase tracking-widest">Bulk Promotion Policy</p>
                                <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
                                    Students will be filtered based on their final GPA. In the next step, you can manually override promotion status for individual cases.
                                </p>
                            </div>
                        </div>
                    </Card>

                    {/* Pending State Placeholder */}
                    <div className="bg-surface-container-low/30 rounded-2xl p-12 border-2 border-dashed border-surface-container flex flex-col items-center justify-center text-center py-20 space-y-6">
                        <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-sm">
                            <Icon name="person_search" className="text-4xl text-on-surface-variant/20" />
                        </div>
                        <div className="space-y-2">
                            <h4 className="text-lg font-bold font-headline">Pending Selection</h4>
                            <p className="text-on-surface-variant/40 max-w-xs text-xs font-medium leading-relaxed uppercase tracking-widest">
                                Please select both 'From' and 'To' classes to load the student list and performance records.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Summary */}
                <div className="col-span-12 lg:col-span-4 space-y-6">
                    <Card className="p-8 border-none shadow-sm space-y-8 bg-white">
                        <h4 className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">Promotion Summary</h4>
                        <div className="space-y-1">
                            {[
                                { label: 'Students in Class', value: '--' },
                                { label: 'Eligible for Promotion', value: '--', variant: 'tertiary' },
                                { label: 'Needs Review', value: '--', variant: 'error' },
                            ].map((row, idx) => (
                                <div key={idx} className="flex justify-between items-center py-4 border-b border-surface-container last:border-0">
                                    <span className="text-sm font-medium text-on-surface-variant">{row.label}</span>
                                    <span className={`font-black text-lg ${row.variant === 'tertiary' ? 'text-tertiary' : row.variant === 'error' ? 'text-error' : 'text-on-surface'}`}>{row.value}</span>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="p-8 border-none bg-secondary text-white shadow-2xl space-y-8 relative overflow-hidden group">
                        <div className="relative z-10 space-y-8">
                            <div className="space-y-2">
                                <h4 className="text-xl font-bold font-headline">Ready to proceed?</h4>
                                <p className="text-xs opacity-70 font-medium leading-relaxed">Ensure all final grades are uploaded before initiating the promotion flow.</p>
                            </div>
                            <Button className="w-full py-4 bg-white text-secondary hover:bg-white/90 shadow-xl shadow-black/10 group-active:scale-95 transition-transform" icon="arrow_forward">
                                Load Student List
                            </Button>
                        </div>
                        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000"></div>
                    </Card>
                </div>
            </div>

            {/* Step 2 Preview: Student Table */}
            <section className="pt-10 border-t border-surface-container space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                    <div className="space-y-1">
                        <Badge variant="primary" className="text-[8px] font-black uppercase tracking-widest px-4">Step 2 Preview</Badge>
                        <h3 className="text-2xl font-black font-headline text-on-surface tracking-tight">Student Performance List</h3>
                    </div>
                    <Button variant="secondary" icon="done_all" className="shadow-lg shadow-tertiary/20">Bulk Promote Passing Students</Button>
                </div>

                <Card className="border-none shadow-sm overflow-hidden p-0 bg-white">
                    <div className="overflow-x-auto">
                        <Table headers={[
                            <input type="checkbox" className="rounded-md border-surface-container text-primary" />,
                            'Student Name', 'Current GPA', 'Attendance', 'Status', 'Action'
                        ]}>
                            {students.map((student, idx) => (
                                <TableRow key={idx} className="hover:bg-slate-50 transition-colors">
                                    <TableCell>
                                        <input type="checkbox" checked={student.status === 'Pass'} className="rounded-md border-surface-container text-primary" />
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className={`w-9 h-9 rounded-full flex items-center justify-center font-black text-[10px] shadow-inner ${student.variant === 'tertiary' ? 'bg-tertiary/10 text-tertiary' : 'bg-primary/10 text-primary'}`}>
                                                {student.initials}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-on-surface leading-tight">{student.name}</p>
                                                <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">ID: {student.id}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm font-black text-on-surface">{student.gpa}</TableCell>
                                    <TableCell className="text-xs font-bold text-on-surface-variant/60">{student.attendance}</TableCell>
                                    <TableCell>
                                        <Badge variant={student.variant} className="text-[8px] font-black uppercase tracking-widest">{student.status}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="sm" className="text-[10px] font-black uppercase tracking-widest text-primary p-0">Edit Status</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </Table>
                    </div>
                </Card>
            </section>
        </div>
    );
}
