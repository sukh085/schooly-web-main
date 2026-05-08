import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

const otherAssignments = [
    { title: 'Literature: Modernism', info: 'Submitted 2 hours ago', status: 'Done', variant: 'tertiary' as const, icon: 'auto_stories' },
    { title: 'Organic Chemistry Lab', info: 'Due tomorrow, 11:59 PM', status: 'To Do', variant: 'surface' as const, icon: 'science' },
    { title: 'World War II Analysis', info: 'Graded Oct 24th', status: '92%', variant: 'primary' as const, icon: 'history_edu' },
];

export function AssignmentSubmissions() {
    return (
        <div className="space-y-10 max-w-7xl mx-auto">
            {/* Page Header */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-on-surface tracking-tight font-headline mb-2">My Assignments</h1>
                    <p className="text-on-surface-variant max-w-md font-medium">Stay organized and track your progress through the current semester's tasks.</p>
                </div>
                <div className="flex gap-2 p-1 bg-surface-container-low rounded-full shadow-inner">
                    <Button size="sm" className="bg-white text-primary shadow-sm rounded-full px-6 hover:bg-white">Active</Button>
                    <Button variant="ghost" size="sm" className="text-on-surface-variant hover:text-on-surface rounded-full px-6">Archived</Button>
                </div>
            </header>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2 space-y-8">
                    {/* Featured Assignment */}
                    <Card className="p-8 group relative overflow-hidden border-none shadow-sm space-y-8">
                        <div className="absolute top-4 right-4">
                            <Badge variant="secondary" className="text-[10px]">Due in 2 days</Badge>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                                <Icon name="functions" className="text-3xl" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-primary uppercase tracking-widest leading-none mb-1">Mathematics • Advanced Calculus</p>
                                <h2 className="text-2xl font-bold text-on-surface font-headline leading-tight">Vector Fields & Surface Integrals</h2>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <p className="text-on-surface-variant leading-relaxed">
                                Complete the problem set from Chapter 4. Please ensure all steps for the Stokes' Theorem application are documented. Visual sketches of the vector fields are highly encouraged for partial credit.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest bg-surface-container px-4 py-2 rounded-xl transition-colors hover:bg-surface-container-high cursor-pointer">
                                    <Icon name="attach_file" className="text-sm" /> worksheet_stokes.pdf
                                </div>
                                <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest bg-surface-container px-4 py-2 rounded-xl transition-colors hover:bg-surface-container-high cursor-pointer">
                                    <Icon name="link" className="text-sm" /> recorded_lecture_v3.mp4
                                </div>
                            </div>
                        </div>

                        {/* Upload Zone */}
                        <div className="border-2 border-dashed border-slate-100 rounded-2xl p-10 bg-surface-container-low/50 flex flex-col items-center justify-center text-center group-hover:bg-surface-container-low transition-colors cursor-pointer border-spacing-4">
                            <div className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                                <Icon name="cloud_upload" />
                            </div>
                            <h3 className="font-bold text-on-surface mb-1">Upload Submission</h3>
                            <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">Drag and drop your PDF or DOCX files here</p>
                            <Button className="mt-6 px-10 py-3 shadow-lg shadow-primary/20" icon="add">Browse Files</Button>
                        </div>
                    </Card>

                    {/* Teacher Feedback */}
                    <Card className="p-8 border-none shadow-sm space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-bold text-on-surface font-headline">Teacher Feedback</h3>
                            <Badge variant="tertiary" className="text-[10px] font-black uppercase">Graded: 94/100</Badge>
                        </div>
                        <div className="flex gap-6 p-6 bg-surface-container-low/50 rounded-2xl border border-slate-100/50">
                            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCns67dgnQJr10KpGRZaiO_G7CBFaUuzhhCVTGx_gCtjDxR8FcbzloJR3BOW6b620vgiyZ502ziWfdyviltt6CEszlrOIWFc6lPEZUWaYqbG_wvxstsqDYBJJWwFtRY2KvKiO5lhsz7s70uAn2tVgUy9a2yA1Y1027cESmNx7gBcdcrIFy_pgamK8CT5o_l05hOlIp6i9Ue8Sf-MgtLFLue8GYF8FTfvD8mzfe9vTamHjPOW4P8HwRD8ufDC1LVAXPt-cqWWoUDCEh" alt="Dr. Eleanor Rigby" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-on-surface mb-1">Dr. Eleanor Rigby <span className="font-normal text-on-surface-variant/40 ml-1 uppercase text-[10px] font-bold tracking-widest">• Applied Sciences</span></p>
                                <p className="text-on-surface-variant leading-relaxed italic text-sm">
                                    "Excellent work on the visual representations of the vector fields, Alex. Your integration steps were flawless, though watch out for the sign conventions on the orientation of the surface in Question 3. Keep it up!"
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Sidebar Column */}
                <div className="space-y-8">
                    {/* Weekly Progress */}
                    <Card className="p-8 border-none bg-primary text-white shadow-2xl space-y-8 flex flex-col justify-between aspect-square">
                        <div className="flex justify-between items-start">
                            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                                <Icon name="insights" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Weekly Progress</span>
                        </div>
                        <div>
                            <p className="text-5xl font-black mb-2 font-headline leading-none">82%</p>
                            <p className="text-xs opacity-70 font-medium leading-relaxed">Assignments completed this month. You're in the top 5% of the class!</p>
                        </div>
                        <div className="h-2.5 bg-white/20 rounded-full overflow-hidden shadow-inner">
                            <div className="h-full bg-white rounded-full transition-all duration-1000 shadow-sm" style={{ width: '82%' }}></div>
                        </div>
                    </Card>

                    {/* Status Filter List */}
                    <div className="space-y-4 px-2">
                        <h4 className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest ml-1">Other Assignments</h4>
                        {otherAssignments.map((assignment, idx) => (
                            <Card key={idx} className="p-5 border-none shadow-sm flex items-center gap-4 hover:shadow-md transition-all cursor-pointer group bg-surface-container-low/30 hover:bg-white active:scale-95 duration-150">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${assignment.variant === 'tertiary' ? 'bg-tertiary/10 text-tertiary' : assignment.variant === 'primary' ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-400'}`}>
                                    <Icon name={assignment.icon} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h5 className="text-sm font-bold text-on-surface truncate group-hover:text-primary transition-colors">{assignment.title}</h5>
                                    <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">{assignment.info}</p>
                                </div>
                                <Badge variant={assignment.variant} className="text-[8px]">{assignment.status}</Badge>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
