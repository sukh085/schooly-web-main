import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

const dynamicFields = [
    { name: 'Student Name', icon: 'person' },
    { name: 'Roll No', icon: 'badge' },
    { name: 'Subject List', icon: 'list_alt' },
    { name: 'Student Photo', icon: 'photo_camera' },
    { name: 'Verification QR', icon: 'qr_code_2' },
    { name: 'Principal Signature', icon: 'history_edu' },
];

const examSubjects = [
    { name: 'Mathematics', date: 'May 12' },
    { name: 'Physics', date: 'May 14' },
    { name: 'Comp. Science', date: 'May 16' },
    { name: 'English Lit.', date: 'May 19' },
];

export function AdmitCardDesigner() {
    return (
        <div className="flex h-[calc(100vh-140px)] -mt-10 -mx-10 overflow-hidden bg-surface-container-low/30 font-body antialiased">
            {/* Left Panel: Dynamic Fields */}
            <aside className="w-80 bg-white/60 backdrop-blur-2xl p-8 flex flex-col gap-8 border-r border-surface-container shrink-0">
                <div>
                    <h2 className="text-xl font-black font-headline text-on-surface tracking-tight">Dynamic Fields</h2>
                    <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mt-1">Drag fields to the canvas</p>
                </div>

                <div className="flex flex-col gap-3 overflow-y-auto no-scrollbar pb-10">
                    {dynamicFields.map((field, idx) => (
                        <div key={idx} className="group cursor-grab active:scale-95 duration-200 bg-white p-4 rounded-2xl shadow-sm border border-surface-container hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/5 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                                    <Icon name={field.icon} className="text-lg" />
                                </div>
                                <span className="font-bold text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">{field.name}</span>
                            </div>
                        </div>
                    ))}
                    <div className="mt-8 pt-8 border-t border-surface-container">
                        <Button variant="surface" icon="add" className="w-full py-4 rounded-xl text-xs font-black uppercase tracking-widest bg-primary/5 text-primary border-none hover:bg-primary/10 transition-all">
                            Custom Field
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Center: Live Preview */}
            <section className="flex-1 overflow-y-auto p-12 flex flex-col items-center">
                <div className="w-full max-w-4xl mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black text-on-surface tracking-tight font-headline">Live Preview</h1>
                        <p className="text-on-surface-variant font-medium opacity-60">Template: Semi-Annual Examination 2024</p>
                    </div>
                    <div className="flex gap-4">
                        <Button variant="surface" icon="print" className="rounded-full px-8 shadow-sm">Print Preview</Button>
                        <Button icon="save" className="rounded-full px-8 shadow-xl shadow-primary/20">Save Template</Button>
                    </div>
                </div>

                {/* Admit Card Designer Canvas */}
                <Card className="w-full max-w-3xl aspect-[1.414/1] bg-white rounded-[2.5rem] shadow-2xl p-12 relative overflow-hidden flex flex-col border border-surface-container shrink-0">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-16 border-b-4 border-primary pb-8">
                        <div className="flex gap-6 items-center">
                            <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
                                <Icon name="school" className="text-5xl" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-3xl font-black text-on-surface tracking-tighter uppercase font-headline leading-none">Scholar Slate</h3>
                                <p className="text-[10px] tracking-[0.3em] text-on-surface-variant font-black uppercase opacity-40">Academic Excellence</p>
                            </div>
                        </div>
                        <div className="text-right space-y-3">
                            <Badge variant="primary" className="px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md">Admit Card</Badge>
                            <p className="text-sm font-black text-on-surface opacity-60">Session 2024-25</p>
                        </div>
                    </div>

                    <div className="flex gap-12 flex-1">
                        {/* Left Column */}
                        <div className="w-48 flex flex-col gap-8">
                            <div className="w-48 h-56 bg-surface-container-low/50 border-2 border-dashed border-surface-container rounded-[2rem] flex flex-col items-center justify-center gap-2 overflow-hidden relative shadow-inner">
                                <img className="w-full h-full object-cover" src="https://i.pravatar.cc/300?u=ethan" alt="Student" />
                            </div>
                            <div className="space-y-2">
                                <span className="text-[9px] uppercase font-black text-on-surface-variant/30 tracking-[0.2em] ml-1">Student Signature</span>
                                <div className="h-16 border-b-2 border-surface-container flex items-end pb-2 italic font-serif text-2xl text-on-surface/40 px-4">Ethan James</div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="flex-1 grid grid-cols-2 gap-y-10 gap-x-6">
                            {[
                                { label: 'Candidate Name', value: 'Ethan James Alexander' },
                                { label: 'Roll Number', value: 'SS-2024-0892', variant: 'primary' },
                                { label: 'Class / Section', value: 'Grade 11 - Alpha' },
                                { label: 'Date of Birth', value: '14 Oct 2008' },
                            ].map((field, idx) => (
                                <div key={idx} className="space-y-1">
                                    <span className="text-[9px] uppercase font-black text-on-surface-variant/30 tracking-[0.2em] ml-1">{field.label}</span>
                                    <p className={`text-xl font-black ${field.variant === 'primary' ? 'text-primary' : 'text-on-surface'} tracking-tight`}>{field.value}</p>
                                </div>
                            ))}
                            <div className="col-span-2 space-y-4 mt-4">
                                <span className="text-[9px] uppercase font-black text-on-surface-variant/30 tracking-[0.2em] ml-1">Subject Examination List</span>
                                <div className="grid grid-cols-2 gap-3">
                                    {examSubjects.map((sub, idx) => (
                                        <div key={idx} className="bg-surface-container-low/30 px-5 py-3 rounded-2xl flex justify-between items-center shadow-inner border border-surface-container/50">
                                            <span className="text-xs font-bold text-on-surface">{sub.name}</span>
                                            <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">{sub.date}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-auto pt-10 flex justify-between items-end">
                        <div className="flex gap-6 items-center">
                            <div className="w-20 h-20 bg-white p-2 rounded-2xl border border-surface-container shadow-sm flex items-center justify-center">
                                <Icon name="qr_code_2" className="text-4xl text-on-surface-variant/20" />
                            </div>
                            <div className="text-[8px] leading-relaxed text-on-surface-variant/40 max-w-[200px] font-medium uppercase tracking-wider">
                                Scan QR to verify candidate authenticity. This document is electronically generated and remains property of the academic board.
                            </div>
                        </div>
                        <div className="text-center w-48 space-y-4">
                            <div className="space-y-1">
                                <p className="font-serif italic text-2xl text-on-surface/40 leading-none">Dr. Sarah Miller</p>
                                <div className="border-t-2 border-surface-container pt-2">
                                    <span className="text-[9px] uppercase font-black text-on-surface tracking-widest opacity-40">Controller of Exams</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </section>

            {/* Right Panel: Styling Controls */}
            <aside className="w-80 bg-white/60 backdrop-blur-2xl p-8 flex flex-col gap-10 border-l border-surface-container shrink-0">
                <div>
                    <h2 className="text-xl font-black font-headline text-on-surface tracking-tight">Styling Controls</h2>
                    <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mt-1">Global design system</p>
                </div>

                <div className="space-y-8 overflow-y-auto no-scrollbar pb-10">
                    {/* Colors */}
                    <div className="space-y-4">
                        <label className="text-[9px] font-black text-on-surface-variant/30 uppercase tracking-[0.2em]">Theme Primary Color</label>
                        <div className="flex gap-4">
                            {['#3130c0', '#6b38d4', '#005338', '#0b1c30'].map(c => (
                                <button key={c} className="w-8 h-8 rounded-full shadow-sm ring-2 ring-transparent hover:ring-primary/20 transition-all active:scale-90" style={{ backgroundColor: c }} />
                            ))}
                            <button className="w-8 h-8 rounded-full border-2 border-surface-container flex items-center justify-center text-on-surface-variant/40 hover:text-primary transition-colors">
                                <Icon name="colorize" className="text-sm" />
                            </button>
                        </div>
                    </div>

                    {/* Typography */}
                    <div className="space-y-4">
                        <label className="text-[9px] font-black text-on-surface-variant/30 uppercase tracking-[0.2em]">Typography Set</label>
                        <div className="flex flex-col gap-2">
                            <button className="w-full text-left p-4 rounded-[1.25rem] bg-primary/5 border-2 border-primary text-xs font-black uppercase tracking-widest text-primary flex justify-between items-center">
                                Manrope & Inter
                                <Icon name="check_circle" className="text-lg" />
                            </button>
                            {['Playfair & Roboto', 'Montserrat & Open Sans'].map(f => (
                                <button key={f} className="w-full text-left p-4 rounded-[1.25rem] bg-white border border-surface-container hover:bg-surface-container-low transition-all text-xs font-black uppercase tracking-widest text-on-surface-variant/60">
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Radius */}
                    <div className="space-y-4">
                        <label className="text-[9px] font-black text-on-surface-variant/30 uppercase tracking-[0.2em]">Corner Radius</label>
                        <div className="flex items-center gap-4">
                            <span className="text-[9px] font-black text-on-surface-variant/30 uppercase tracking-widest">None</span>
                            <div className="flex-1 h-1.5 bg-surface-container rounded-full relative">
                                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-lg shadow-primary/20 ring-4 ring-white"></div>
                            </div>
                            <span className="text-[9px] font-black text-on-surface-variant/30 uppercase tracking-widest">Full</span>
                        </div>
                    </div>

                    {/* Toggles */}
                    <div className="space-y-4">
                        <label className="text-[9px] font-black text-on-surface-variant/30 uppercase tracking-[0.2em]">Quick Toggles</label>
                        <div className="space-y-2">
                            {[
                                { label: 'Header Gradient', active: true },
                                { label: 'Background Pattern', active: false },
                                { label: 'High-Res Print', active: true },
                            ].map((t, idx) => (
                                <div key={idx} className="flex items-center justify-between p-4 rounded-[1.25rem] bg-white border border-surface-container/50 shadow-sm">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">{t.label}</span>
                                    <div className={`w-10 h-5 rounded-full relative transition-colors ${t.active ? 'bg-primary' : 'bg-surface-container'}`}>
                                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all shadow-sm ${t.active ? 'right-0.5' : 'left-0.5'}`}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Smart Tooltip */}
                    <div className="mt-10 bg-gradient-to-br from-primary to-primary-container p-6 rounded-[2rem] text-white shadow-xl shadow-primary/20 relative overflow-hidden">
                        <div className="relative z-10 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                                    <Icon name="auto_awesome" className="text-lg" />
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest">Smart Tip</span>
                            </div>
                            <p className="text-[10px] font-medium leading-relaxed opacity-80 uppercase tracking-wider">
                                Based on your logo, we suggest <span className="underline font-black">Deep Indigo</span> with a <span className="underline font-black">2.5pt stroke</span> for maximum print clarity.
                            </p>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
}
