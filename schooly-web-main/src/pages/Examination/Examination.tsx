import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

export function Examination() {
    return (
        <div className="space-y-8 relative pb-20">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold font-headline text-[#2a2471]">Examination Reports</h1>
                    <p className="text-on-surface-variant text-sm mt-1">
                        Generate comprehensive analytical data for academic evaluation.
                    </p>
                </div>
                <Button variant="surface" size="md" icon="cloud_download" className="bg-white rounded-full font-bold shadow-sm border border-outline-variant/10 text-[#1a2b4b]">
                    Export All
                </Button>
            </header>

            {/* Tabs */}
            <div className="flex items-center gap-2 bg-[#f8fafd] p-1.5 rounded-full w-fit border border-outline-variant/10 shadow-inner">
                <button className="px-6 py-2.5 rounded-full bg-white text-[#2a2471] text-sm font-bold shadow-sm">
                    Term-wise Report
                </button>
                <button className="px-6 py-2.5 rounded-full text-on-surface-variant text-sm font-bold hover:text-[#1a2b4b] transition-colors">
                    Subject-wise Report
                </button>
                <button className="px-6 py-2.5 rounded-full text-on-surface-variant text-sm font-bold hover:text-[#1a2b4b] transition-colors">
                    Fail Student Report
                </button>
            </div>

            {/* Filters */}
            <Card className="p-6 rounded-[2rem] shadow-sm border border-outline-variant/10 bg-white">
                <div className="flex items-center gap-2 mb-6">
                    <Icon name="filter_alt" className="text-[#3f51b5] text-xl" />
                    <h2 className="text-base font-bold text-[#1a2b4b]">Report Filters</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div>
                        <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block mb-2 ml-1">ACADEMIC TERM</label>
                        <div className="flex items-center justify-between text-on-surface font-semibold text-sm bg-[#f8fafd] border border-outline-variant/30 rounded-full px-5 py-3 cursor-pointer hover:border-outline-variant/50 transition-colors truncate">
                            <span className="truncate">Final Examination 2023-2...</span>
                            <Icon name="expand_more" className="text-on-surface-variant shrink-0" />
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block mb-2 ml-1">CLASS</label>
                        <div className="flex items-center justify-between text-on-surface font-semibold text-sm bg-[#f8fafd] border border-outline-variant/30 rounded-full px-5 py-3 cursor-pointer hover:border-outline-variant/50 transition-colors">
                            Grade 10
                            <Icon name="expand_more" className="text-on-surface-variant" />
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block mb-2 ml-1">SECTION</label>
                        <div className="flex items-center justify-between text-on-surface font-semibold text-sm bg-[#f8fafd] border border-outline-variant/30 rounded-full px-5 py-3 cursor-pointer hover:border-outline-variant/50 transition-colors">
                            Section A
                            <Icon name="expand_more" className="text-on-surface-variant" />
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block mb-2 ml-1">SUBJECT (OPTIONAL)</label>
                        <div className="flex items-center justify-between text-on-surface font-semibold text-sm bg-[#f8fafd] border border-outline-variant/30 rounded-full px-5 py-3 cursor-pointer hover:border-outline-variant/50 transition-colors">
                            All Subjects
                            <Icon name="expand_more" className="text-on-surface-variant" />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-4">
                    <Button variant="surface" className="bg-white text-[#3f51b5] border border-[#e0e7ff] rounded-full px-6 py-2.5 font-bold shadow-sm hover:bg-[#f8fafd]" icon="picture_as_pdf">
                        Generate PDF
                    </Button>
                    <Button variant="primary" className="bg-[#1a0b82] text-white rounded-full px-8 py-2.5 font-bold border-none shadow-md hover:bg-[#1a0b82]/90 hover:scale-[1.02]" icon="search">
                        Search
                    </Button>
                </div>
            </Card>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="p-6 rounded-[2rem] border border-outline-variant/10 shadow-sm bg-white hover:-translate-y-1 transition-transform">
                    <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-3">TOTAL STUDENTS</h3>
                    <div className="text-3xl font-extrabold text-[#1a2b4b] mb-3">124</div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#137333]">
                        <Icon name="trending_up" className="text-[14px]" />
                        +12% from Mid-Term
                    </div>
                </Card>
                <Card className="p-6 rounded-[2rem] border border-outline-variant/10 shadow-sm bg-white hover:-translate-y-1 transition-transform">
                    <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-3">PASS PERCENTAGE</h3>
                    <div className="text-3xl font-extrabold text-[#2a2471] mb-3">94.2%</div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#137333]">
                        <Icon name="trending_up" className="text-[14px]" />
                        2.1% improvement
                    </div>
                </Card>
                <Card className="p-6 rounded-[2rem] border border-outline-variant/10 shadow-sm bg-white hover:-translate-y-1 transition-transform">
                    <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-3">CLASS AVERAGE</h3>
                    <div className="text-3xl font-extrabold text-[#2a2471] mb-3">78.5</div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-on-surface-variant">
                        <Icon name="remove" className="text-[14px]" />
                        Stable Performance
                    </div>
                </Card>
                <Card className="p-6 rounded-[2rem] border border-outline-variant/10 shadow-sm bg-white hover:-translate-y-1 transition-transform">
                    <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-3">HIGHEST SCORER</h3>
                    <div className="flex flex-col gap-1 mb-2">
                        <div className="text-3xl font-extrabold text-[#2a2471]">98.4</div>
                        <div className="text-xs font-bold text-on-surface-variant">Liam R. Anderson</div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#137333]">
                        <Icon name="workspace_premium" className="text-[14px]" />
                        Distinction Achieved
                    </div>
                </Card>
            </div>

            {/* Table Card */}
            <Card className="p-0 rounded-[2rem] border border-outline-variant/10 shadow-sm bg-white overflow-hidden">
                <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between">
                    <h2 className="text-lg font-extrabold text-[#1a2b4b]">Detailed Result Preview</h2>
                    <div className="flex items-center gap-3 text-on-surface-variant">
                        <Icon name="print" className="cursor-pointer hover:text-[#1a2b4b] transition-colors" />
                        <Icon name="share" className="cursor-pointer hover:text-[#1a2b4b] transition-colors" />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-white text-on-surface-variant text-[10px] font-bold uppercase tracking-widest border-b border-outline-variant/10">
                            <tr>
                                <th className="px-6 py-5 whitespace-nowrap">ROLL<br/>NO</th>
                                <th className="px-6 py-5 whitespace-nowrap">STUDENT NAME</th>
                                <th className="px-6 py-5 whitespace-nowrap">THEORY<br/>(80)</th>
                                <th className="px-6 py-5 whitespace-nowrap">PRACTICAL<br/>(20)</th>
                                <th className="px-6 py-5 whitespace-nowrap">TOTAL<br/>(100)</th>
                                <th className="px-6 py-5 whitespace-nowrap">GRADE</th>
                                <th className="px-6 py-5 whitespace-nowrap">STATUS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/5">
                            {[
                                { roll: '101', initials: 'AA', name: 'Alice Abbott', theory: 74, practical: 19, total: 93, grade: 'A+', status: 'PASS', isFail: false, avatarColor: 'bg-[#eef2ff] text-[#3f51b5]' },
                                { roll: '102', initials: 'BB', name: 'Benjamin Brooks', theory: 68, practical: 18, total: 86, grade: 'A', status: 'PASS', isFail: false, avatarColor: 'bg-[#f3e8ff] text-[#7e22ce]' },
                                { roll: '103', initials: 'CC', name: 'Catherine Chen', theory: 24, practical: 8, total: 32, grade: 'F', status: 'FAIL', isFail: true, avatarColor: 'bg-[#eef2ff] text-[#3f51b5]' },
                                { roll: '104', initials: 'DK', name: 'David Knight', theory: 52, practical: 15, total: 67, grade: 'B+', status: 'PASS', isFail: false, avatarColor: 'bg-[#f3e8ff] text-[#7e22ce]' },
                            ].map((row, idx) => (
                                <tr key={idx} className="hover:bg-[#f8fafd] transition-colors">
                                    <td className="px-6 py-5 font-bold text-[#1a2b4b] text-sm">{row.roll}</td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-9 h-9 rounded-full flex items-center justify-center font-black text-xs ${row.avatarColor}`}>
                                                {row.initials}
                                            </div>
                                            <div className="font-bold text-[#1a2b4b] text-sm">{row.name}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 font-semibold text-on-surface-variant text-sm">{row.theory}</td>
                                    <td className="px-6 py-5 font-semibold text-on-surface-variant text-sm">{row.practical < 10 ? `0${row.practical}` : row.practical}</td>
                                    <td className={`px-6 py-5 font-extrabold text-base ${row.isFail ? 'text-[#d32f2f]' : 'text-[#3f51b5]'}`}>{row.total}</td>
                                    <td className={`px-6 py-5 font-black text-sm ${row.isFail ? 'text-[#d32f2f]' : 'text-[#137333]'}`}>{row.grade}</td>
                                    <td className="px-6 py-5">
                                        <Badge variant="surface" className={`font-black uppercase text-[9px] tracking-widest px-3 py-1.5 rounded-full ${row.isFail ? 'bg-[#ffebee] text-[#d32f2f]' : 'bg-[#e6f4ea] text-[#137333]'}`}>
                                            {row.status}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-6 flex items-center justify-between text-[10px] font-bold text-on-surface-variant border-t border-outline-variant/10 bg-white">
                    <span>Showing 4 of 124 students in Class 10 A</span>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" icon="chevron_left" className="h-8 w-8 text-on-surface-variant hover:bg-[#f8fafd]" />
                        <div className="w-8 h-8 rounded-full bg-[#2a2471] text-white flex items-center justify-center cursor-pointer shadow-md text-sm font-extrabold transition-transform hover:scale-105">1</div>
                        <div className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer text-[#1a2b4b] transition-colors text-sm font-extrabold">2</div>
                        <div className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer text-[#1a2b4b] transition-colors text-sm font-extrabold">3</div>
                        <Button variant="ghost" size="icon" icon="chevron_right" className="h-8 w-8 text-on-surface-variant hover:bg-[#f8fafd]" />
                    </div>
                </div>
            </Card>
        </div>
    );
}
