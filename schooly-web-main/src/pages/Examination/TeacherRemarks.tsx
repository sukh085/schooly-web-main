import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

export function TeacherRemarks() {
    return (
        <div className="space-y-8 relative pb-20">
            {/* Header & Breadcrumbs */}
            <div>
                <nav className="flex items-center gap-2 text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-3">
                    <span>Academic Portal</span>
                    <Icon name="chevron_right" className="text-[10px]" />
                    <span>Examinations</span>
                    <Icon name="chevron_right" className="text-[10px]" />
                    <span className="text-primary">Teacher Remarks</span>
                </nav>
                <h1 className="text-3xl font-extrabold font-headline text-[#1a2b4b]">Student Qualitative Assessment</h1>
                <p className="text-on-surface-variant text-sm mt-2 max-w-2xl leading-relaxed">
                    Enter comprehensive qualitative feedback for each student. These remarks will be automatically synchronized with the final report cards for the selected term.
                </p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-[2rem] p-4 flex flex-wrap items-center gap-4 shadow-sm border border-outline-variant/10">
                <div className="flex-1 min-w-[200px] px-2">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block mb-2 ml-1">ACADEMIC TERM</label>
                    <div className="flex items-center justify-between text-on-surface font-medium text-sm border border-outline-variant/30 rounded-full px-5 py-3 cursor-pointer hover:border-outline-variant/50 transition-colors">
                        Term 1 - Annual Examination
                        <Icon name="expand_more" className="text-on-surface-variant" />
                    </div>
                </div>
                <div className="flex-1 min-w-[150px] px-2">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block mb-2 ml-1">GRADE / CLASS</label>
                    <div className="flex items-center justify-between text-on-surface font-medium text-sm border border-outline-variant/30 rounded-full px-5 py-3 cursor-pointer hover:border-outline-variant/50 transition-colors">
                        Grade 10
                        <Icon name="expand_more" className="text-on-surface-variant" />
                    </div>
                </div>
                <div className="flex-1 min-w-[200px] px-2">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block mb-2 ml-1">SECTION</label>
                    <div className="flex items-center justify-between text-on-surface font-medium text-sm border border-outline-variant/30 rounded-full px-5 py-3 cursor-pointer hover:border-outline-variant/50 transition-colors">
                        Section A (Jupiter)
                        <Icon name="expand_more" className="text-on-surface-variant" />
                    </div>
                </div>
                <div className="px-2 pt-6">
                    <Button variant="surface" className="bg-[#eef2ff] text-[#3f51b5] font-extrabold rounded-full px-8 py-3 border-none shadow-sm hover:bg-[#e0e7ff] transition-colors" icon="filter_list">
                        Apply Filters
                    </Button>
                </div>
            </div>

            {/* Progress Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-transparent border-none">
                <div className="flex items-center gap-4">
                    <div className="flex -space-x-1.5">
                        <div className="w-7 h-7 rounded-full bg-[#eef2ff] border-2 border-[#f8fafd] flex items-center justify-center text-[9px] font-black text-[#3f51b5] z-10 shadow-sm">12</div>
                        <div className="w-7 h-7 rounded-full bg-[#e6f4ea] border-2 border-[#f8fafd] flex items-center justify-center text-[9px] font-black text-[#137333] z-0 shadow-sm">28</div>
                    </div>
                    <div>
                        <div className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest">SECTION PROGRESS</div>
                        <div className="text-xs font-black text-[#1a2b4b] mt-0.5">28 of 40 Remarks Completed</div>
                    </div>
                </div>
                <div className="w-full sm:w-64 h-2.5 bg-[#e0e7ff] rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-[#5e35b1] rounded-full transition-all duration-1000 ease-out" style={{ width: '70%' }}></div>
                </div>
            </div>

            {/* Main Table */}
            <Card className="p-0 overflow-hidden shadow-sm border border-outline-variant/10 rounded-3xl bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-[#f4f7fb] text-on-surface-variant text-[10px] font-bold uppercase tracking-widest border-b border-outline-variant/10">
                            <tr>
                                <th className="px-8 py-5 rounded-tl-3xl whitespace-nowrap">ROLL</th>
                                <th className="px-8 py-5 whitespace-nowrap">STUDENT NAME</th>
                                <th className="px-8 py-5 whitespace-nowrap">PREVIOUS GRADE</th>
                                <th className="px-8 py-5 whitespace-nowrap">TEACHER REMARKS & FEEDBACK</th>
                                <th className="px-8 py-5 rounded-tr-3xl text-center whitespace-nowrap">STATUS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/5">
                            {[
                                { roll: '#101', name: 'Aiden Thompson', email: 'aiden.t@scholar.edu', prevGrade: 'A+', remark: 'Aiden has shown exceptional analytical skills this term. His participation in class discussions has been consistently strong.', status: 'COMPLETED', statusColor: 'bg-[#e6f4ea] text-[#137333]' },
                                { roll: '#102', name: 'Elena Rodriguez', email: 'elena.r@scholar.edu', prevGrade: 'B', remark: '', status: 'PENDING', statusColor: 'bg-[#fff8e1] text-[#f57f17]' },
                                { roll: '#103', name: 'Marcus Chen', email: 'marcus.c@scholar.edu', prevGrade: 'A-', remark: 'Consistently high marks in mathematics. Needs to focus more on humanities subjects to achieve a well-rounded academic profile.', status: 'COMPLETED', statusColor: 'bg-[#e6f4ea] text-[#137333]' },
                                { roll: '#104', name: 'Zara Williams', email: 'zara.w@scholar.edu', prevGrade: 'B+', remark: '', status: 'PENDING', statusColor: 'bg-[#fff8e1] text-[#f57f17]' },
                            ].map((row, idx) => (
                                <tr key={idx} className="hover:bg-surface-container-lowest/50 transition-colors group">
                                    <td className="px-8 py-6 font-extrabold text-[#3f51b5]">{row.roll}</td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-low shrink-0 border border-outline-variant/10">
                                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${row.name}`} alt={row.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-[#1a2b4b] text-sm">{row.name}</div>
                                                <div className="text-[10px] text-[#3f51b5]/70 font-semibold mt-0.5">{row.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 font-black text-[#1a2b4b] text-base">{row.prevGrade}</td>
                                    <td className="px-8 py-6 w-2/5 min-w-[320px]">
                                        <div className="relative">
                                            <textarea
                                                className={`w-full border-2 rounded-[1.25rem] p-4 text-sm resize-none outline-none focus:ring-4 focus:ring-[#3f51b5]/10 transition-all overflow-y-auto ${row.status === 'COMPLETED' ? 'border-[#e0e7ff] bg-white shadow-sm text-[#1a2b4b] font-medium' : 'border-[#e0e7ff] bg-[#f8fafd] placeholder:text-on-surface-variant/50'}`}
                                                rows={2}
                                                placeholder="Write feedback here..."
                                                defaultValue={row.remark}
                                            />
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <Badge variant="surface" className={`font-black uppercase text-[9px] tracking-wider px-3.5 py-1.5 rounded-full mx-auto ${row.statusColor}`}>
                                            {row.status}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-6 flex items-center justify-between text-[10px] font-bold text-on-surface-variant border-t border-outline-variant/10">
                    <span>Showing 1-4 of 40 students</span>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" icon="chevron_left" className="h-8 w-8 text-on-surface-variant" />
                        <div className="w-8 h-8 rounded-full bg-[#3f51b5] text-white flex items-center justify-center cursor-pointer shadow-md text-sm font-extrabold transition-transform hover:scale-105">1</div>
                        <div className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer text-[#1a2b4b] transition-colors text-sm font-extrabold">2</div>
                        <div className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer text-[#1a2b4b] transition-colors text-sm font-extrabold">3</div>
                        <Button variant="ghost" size="icon" icon="chevron_right" className="h-8 w-8 text-on-surface-variant" />
                    </div>
                </div>
            </Card>

            {/* Bottom Actions */}
            <div className="flex items-center justify-end gap-8 pt-4 pr-4">
                <button className="text-[#3f51b5] font-extrabold text-sm hover:text-[#283593] transition-colors">
                    Save as Draft
                </button>
                <Button variant="primary" className="bg-[#1a0b82] hover:bg-[#1a0b82]/90 text-white rounded-full px-8 py-4 font-bold border-none shadow-xl transition-transform hover:-translate-y-0.5">
                    Publish Remarks
                </Button>
            </div>

            {/* FAB */}
            <div className="fixed bottom-8 right-8 w-14 h-14 bg-[#5e35b1] rounded-full flex items-center justify-center text-white shadow-xl cursor-pointer hover:scale-110 transition-transform">
                <Icon name="help_outline" className="text-2xl" />
            </div>
        </div>
    );
}
