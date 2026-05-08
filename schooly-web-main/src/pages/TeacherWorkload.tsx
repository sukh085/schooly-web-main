import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

const teachers = [
    {
        name: 'Prof. Adrian Aris',
        dept: 'Science Dept',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxN158Sqr7qOocHHvIugmYaMnDb_VQc6TtvmZQZSge2jSGRIGslRHIvL9aigpcNGmcgD7aXwda28UE8Gu0YGbmSOjf5VCRdfH57FukmcxfWOuArgG7nzxtNbwBFJGrNNlJD3FPbqsJcL240R-w_9FXcfvKcTFo8t8xYKEE0O0faClF3sF6Luv6V57CgfHJP2IaoYWv5phKFOmJ0VVHUqciRv-UFgixpdboLar2TU5HinFecSvxwLEdfgESwiHO6vRbNaXROL1wc0Ms',
        lectures: 22,
        free: 8,
        utilization: 74,
        variant: 'tertiary',
        schedule: [
            [1, 1, 1, 1, 1],
            [1, 0, 1, 1, 0]
        ]
    },
    {
        name: 'Ms. Sarah Jenkins',
        dept: 'Mathematics',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0hcEi8AzkwTQ1ExMPUvjoez89fYgI85HI8q2wRYLptX4VUK35zjbdqPLA-rymEm5Sy7LDXzzj2CY9qhlx8O_6W0dcLBwBTy9E34-A78RC_lW02MF-2-vRZ0z-bAn1sUhD8Dt0SO3bRSdfDbIgQONbx8E6C7gPjdQGp-QhtO7wA52Fo66WMh6V8Do2CTN74B5dL1G4H8_J5JCddj-8FyDkKt6dnqV3P6UhvdP2MLAKOxIQGxMwD9yNRfP7A6Gmq2cH9p0grNLzUfrN',
        lectures: 18,
        absent: true,
        gap: ['10:00 AM - 11:30 AM (Calc III)', '01:00 PM - 02:30 PM (Algebra)'],
        variant: 'secondary'
    },
    {
        name: 'Mr. David Chen',
        dept: 'Humanities',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXNk3DVgxdlwpQZoQ8vVhex7pmaDYygOpe5ot2NIYfXbzAZ2L4DLUFp-Ml1-9oP1xyzDAxxcppGdlRnAYBF2NJRxtKYmnHFjyrdyQsN66Sqry0HEnMvt0eO0c5EWfHZNJiaCa2KkGi2kWA0s8rNSpRuNrDMwwaB2DG8gMf7nIj2MfgnjIm9GGtzryG-GLJtx2IQIHv-gFaNsdJpLl60_ZwMjJgCN--WczI4SXlykGaErgn4fTrHoMIO96uJgq_gD15Hc_tf8lbd10B',
        lectures: 12,
        free: 16,
        utilization: 40,
        schedule: [
            [0, 1, 0, 1, 0],
            [1, 0, 1, 0, 1]
        ]
    },
    {
        name: 'Dr. Emily Watson',
        dept: 'Literature',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrpncSDoTBHasED9S96MZdbcPjzf_sEtd0ox124qMb2aviL5fwm0W9CvK6iAu_XkH1cCz5O-mLnd8dYepq-v4O2TceQa4t1wKG5T-fNPxG4kjCmAdhjDiccEBpDZw1WjayGsNySRkliZor3E4JWP2FhVoiyIFBM9LpSARyrM4-RiseiOvRbIs7YZWkJA7vJX_v9hA9S5CH6lRYcBDYgawqjZfL_aF0YdbTKQRCvMtecG7qZSdhGk5NJR4V4YOl7V31k6uPDYX0Fs8D',
        lectures: 24,
        free: 6,
        utilization: 82,
        schedule: [
            [1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1]
        ]
    }
];

export function TeacherWorkload() {
    return (
        <div className="flex-1 flex flex-col gap-10">
            {/* Header */}
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-4">
                <div className="max-w-2xl space-y-4">
                    <nav className="flex items-center gap-2 text-[10px] font-black text-on-surface-variant/30 uppercase tracking-[0.2em] mb-4">
                        <span>Academic Management</span>
                        <Icon name="chevron_right" className="text-[10px]" />
                        <span className="text-primary/60">Faculty Timetables</span>
                    </nav>
                    <h1 className="text-5xl font-black text-on-surface tracking-tight font-headline italic leading-none">Teacher Workload</h1>
                    <p className="text-on-surface-variant font-medium opacity-60 text-lg leading-relaxed">
                        Manage institutional workload and substituted schedules.
                        Balance faculty time distribution with precision.
                    </p>
                </div>

                <div className="flex gap-2 p-2 bg-surface-container-low/40 rounded-[1.5rem]">
                    <button className="px-8 py-3 rounded-xl bg-white shadow-lg text-[10px] font-black uppercase tracking-widest text-primary">All Faculty</button>
                    <button className="px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 hover:text-on-surface transition-all">Science</button>
                    <button className="px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 hover:text-on-surface transition-all">Mathematics</button>
                </div>
            </header>

            {/* Alert Section */}
            <Card className="bg-rose-50/50 border-rose-100 p-8 rounded-[2.5rem] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-rose-500 flex items-center justify-center text-white shadow-xl shadow-rose-200">
                        <Icon name="warning" className="text-3xl" fill={true} />
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-xl font-black text-on-surface">Substitution Needed (3)</h3>
                        <p className="text-on-surface-variant font-medium opacity-60">
                            Prof. Aris, Ms. Sarah, and Mr. David are absent today. Morning sessions pending assignment.
                        </p>
                    </div>
                </div>
                <Button className="h-14 bg-rose-500 text-white font-black text-xs uppercase tracking-widest px-10 rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-rose-200">
                    Assign Substitutes
                    <Icon name="arrow_forward" className="ml-2" />
                </Button>
            </Card>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-32">
                {teachers.map((teacher, idx) => (
                    <Card key={idx} className={`p-8 border-none shadow-xl shadow-primary/5 rounded-[2.5rem] relative overflow-hidden group transition-all hover:scale-[1.02] ${teacher.absent ? 'bg-rose-50/20 ring-1 ring-rose-100' : 'bg-white'
                        }`}>
                        {teacher.absent && (
                            <div className="absolute top-6 right-6 flex items-center gap-2 px-4 py-1.5 bg-rose-500 text-white rounded-full text-[9px] font-black uppercase tracking-widest animate-pulse z-20">
                                <Icon name="person_off" className="text-[12px]" fill={true} />
                                ABSENT
                            </div>
                        )}

                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div className="flex gap-4">
                                <img
                                    src={teacher.avatar}
                                    className={`w-16 h-16 rounded-2xl object-cover shadow-lg ${teacher.absent ? 'grayscale opacity-40' : ''}`}
                                />
                                <div className="space-y-1">
                                    <h4 className="text-xl font-black text-on-surface">{teacher.name}</h4>
                                    <Badge variant={teacher.variant as any} className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
                                        {teacher.dept}
                                    </Badge>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={`text-4xl font-black font-headline tracking-tighter ${teacher.absent ? 'text-rose-500' : 'text-primary'}`}>
                                    {teacher.lectures}
                                </p>
                                <p className="text-[9px] font-black text-on-surface-variant/30 uppercase tracking-widest">Lectures / wk</p>
                            </div>
                        </div>

                        {teacher.absent ? (
                            <div className="space-y-6 relative z-10">
                                <div className="bg-white/60 p-6 rounded-2xl border border-rose-100/50 space-y-3">
                                    <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest">Today's Schedule Gap:</p>
                                    <div className="space-y-1">
                                        {teacher.gap?.map((g, gIdx) => (
                                            <p key={gIdx} className="text-sm font-black text-on-surface opacity-80">{g}</p>
                                        ))}
                                    </div>
                                </div>
                                <Button className="w-full h-14 bg-rose-500 text-white font-black text-xs uppercase tracking-widest rounded-2xl">
                                    Assign Quick Substitute
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-8 relative z-10">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-5 rounded-2xl bg-surface-container-low/30 border border-surface-container/30">
                                        <p className="text-[9px] font-black text-on-surface-variant/40 uppercase tracking-widest mb-1">Free Periods</p>
                                        <p className="text-2xl font-black text-secondary">{teacher.free}</p>
                                    </div>
                                    <div className="p-5 rounded-2xl bg-surface-container-low/30 border border-surface-container/30">
                                        <p className="text-[9px] font-black text-on-surface-variant/40 uppercase tracking-widest mb-1">Utilization</p>
                                        <p className="text-2xl font-black text-on-surface">{teacher.utilization}%</p>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Icon name="grid_view" className="text-sm" />
                                        Weekly Rhythm
                                    </p>
                                    <div className="grid grid-cols-5 gap-2 h-20">
                                        {teacher.schedule?.flat().map((slot, sIdx) => (
                                            <div
                                                key={sIdx}
                                                className={`rounded-lg transition-all duration-500 ${slot === 1 ? 'bg-primary shadow-lg shadow-primary/10' : 'bg-surface-container/30'
                                                    } group-hover:scale-y-110`}
                                                style={{ transitionDelay: `${sIdx * 30}ms` }}
                                            ></div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </Card>
                ))}
            </div>
        </div>
    );
}
