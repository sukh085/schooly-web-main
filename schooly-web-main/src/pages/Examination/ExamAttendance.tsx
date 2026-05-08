import { useState } from 'react';
import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

type AttendanceStatus = 'present' | 'absent' | 'leave';

interface StudentData {
    id: number;
    roll: string;
    initials: string;
    name: string;
    studentId: string;
    seat: string;
    status: AttendanceStatus | null;
}

const initialStudents: StudentData[] = [
    { id: 1, roll: '001', initials: 'AB', name: 'Adrian Bennett', studentId: 'STU-2024-001', seat: 'Row 1, Seat 4', status: 'present' },
    { id: 2, roll: '002', initials: 'CC', name: 'Clarissa Chen', studentId: 'STU-2024-042', seat: 'Row 1, Seat 5', status: 'absent' },
    { id: 3, roll: '003', initials: 'DW', name: 'Daniel Wright', studentId: 'STU-2024-106', seat: 'Row 2, Seat 1', status: 'present' },
    { id: 4, roll: '004', initials: 'EK', name: 'Elena Kovic', studentId: 'STU-2024-088', seat: 'Row 2, Seat 2', status: 'leave' },
    { id: 5, roll: '005', initials: 'FR', name: 'Franklin Reed', studentId: 'STU-2024-115', seat: 'Row 2, Seat 3', status: 'present' },
];

export function ExamAttendance() {
    const [term, setTerm] = useState("Mid-Term 2024");
    const [cls, setCls] = useState("Grade 10");
    const [section, setSection] = useState("Section A (Sci)");
    const [students, setStudents] = useState<StudentData[]>(initialStudents);

    const updateStatus = (id: number, status: AttendanceStatus) => {
        setStudents(prev => prev.map(s => s.id === id ? { ...s, status } : s));
    };

    const handleResetFilters = () => {
        setTerm("Mid-Term 2024");
        setCls("Grade 10");
        setSection("Section A (Sci)");
    };

    const presentCount = students.filter(s => s.status === 'present').length;
    const absentCount = students.filter(s => s.status === 'absent').length;

    return (
        <div className="space-y-6 relative pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                    <nav className="flex items-center gap-2 text-on-surface-variant text-[9px] font-bold uppercase tracking-widest mb-2">
                        <span>DASHBOARD</span>
                        <Icon name="chevron_right" className="text-[10px]" />
                        <span>EXAMINATIONS</span>
                        <Icon name="chevron_right" className="text-[10px]" />
                        <span className="text-[#3f51b5]">ATTENDANCE TRACKING</span>
                    </nav>
                    <h1 className="text-3xl font-extrabold font-headline text-[#1a2b4b]">Attendance Tracking</h1>
                    <p className="text-on-surface-variant text-sm mt-1">
                        Manage and record real-time attendance for the Mid-Term 2024 Examination Session.
                    </p>
                </div>
                <div className="flex items-center gap-2 bg-[#eef2ff] px-4 py-2 rounded-full border border-[#e0e7ff] shadow-sm">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mr-1">SESSION STATUS</span>
                    <span className="text-sm font-extrabold text-[#1a2b4b]">Active: Room 402B</span>
                    <div className="w-6 h-6 rounded-full bg-[#10b981] flex items-center justify-center text-white ml-2">
                        <Icon name="verified_user" className="text-[14px]" />
                    </div>
                </div>
            </div>

            {/* Filters */}
            <Card className="p-4 rounded-3xl shadow-sm border border-outline-variant/10 bg-white flex flex-col md:flex-row items-center gap-6">
                <div className="flex items-center gap-2 text-on-surface-variant px-2">
                    <Icon name="filter_alt" className="text-xl" />
                    <span className="text-sm font-bold">Filters:</span>
                </div>
                <div className="flex flex-wrap items-center gap-4 flex-1">
                    <div className="flex items-center gap-3">
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Term</span>
                        <div className="relative">
                            <select 
                                value={term}
                                onChange={(e) => setTerm(e.target.value)}
                                className="appearance-none bg-[#f8fafd] border border-outline-variant/30 rounded-full pl-4 pr-10 py-2 text-sm font-extrabold text-[#1a2b4b] cursor-pointer hover:border-outline-variant/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#3f51b5]/30"
                            >
                                <option>Mid-Term 2024</option>
                                <option>Finals 2024</option>
                                <option>Unit Test 1</option>
                            </select>
                            <Icon name="expand_more" className="text-on-surface-variant text-lg absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Class</span>
                        <div className="relative">
                            <select 
                                value={cls}
                                onChange={(e) => setCls(e.target.value)}
                                className="appearance-none bg-[#f8fafd] border border-outline-variant/30 rounded-full pl-4 pr-10 py-2 text-sm font-extrabold text-[#1a2b4b] cursor-pointer hover:border-outline-variant/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#3f51b5]/30"
                            >
                                <option>Grade 9</option>
                                <option>Grade 10</option>
                                <option>Grade 11</option>
                            </select>
                            <Icon name="expand_more" className="text-on-surface-variant text-lg absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Section</span>
                        <div className="relative">
                            <select 
                                value={section}
                                onChange={(e) => setSection(e.target.value)}
                                className="appearance-none bg-[#f8fafd] border border-outline-variant/30 rounded-full pl-4 pr-10 py-2 text-sm font-extrabold text-[#1a2b4b] cursor-pointer hover:border-outline-variant/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#3f51b5]/30"
                            >
                                <option>Section A (Sci)</option>
                                <option>Section B (Arts)</option>
                                <option>Section C (Comm)</option>
                            </select>
                            <Icon name="expand_more" className="text-on-surface-variant text-lg absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                    </div>
                </div>
                <Button variant="ghost" onClick={handleResetFilters} className="text-[#3f51b5] font-bold text-sm px-6 hover:bg-[#eef2ff]" icon="restart_alt">
                    Reset Filters
                </Button>
            </Card>

            {/* Main Table Card */}
            <Card className="p-0 rounded-3xl border border-outline-variant/10 shadow-sm bg-white overflow-visible relative">
                <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#eef2ff] text-[#3f51b5] flex items-center justify-center">
                            <Icon name="assignment_ind" className="text-[18px]" />
                        </div>
                        <h2 className="text-lg font-extrabold text-[#1a2b4b]">Examinee Roster</h2>
                    </div>
                    <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-[#1a2b4b]">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#10b981]"></div> Present: {presentCount}
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#ef4444]"></div> Absent: {absentCount}
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-white text-on-surface-variant text-[9px] font-bold uppercase tracking-widest border-b border-outline-variant/10">
                            <tr>
                                <th className="px-8 py-5 whitespace-nowrap">ROLL<br/>NO.</th>
                                <th className="px-8 py-5 whitespace-nowrap">STUDENT NAME</th>
                                <th className="px-8 py-5 whitespace-nowrap">STUDENT<br/>ID</th>
                                <th className="px-8 py-5 whitespace-nowrap">SEAT<br/>ASSIGNMENT</th>
                                <th className="px-8 py-5 whitespace-nowrap text-center">ATTENDANCE STATUS</th>
                                <th className="px-8 py-5 whitespace-nowrap text-right">ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/5">
                            {students.map((row) => (
                                <tr key={row.id} className="hover:bg-[#f8fafd] transition-colors group">
                                    <td className="px-8 py-6 font-extrabold text-[#1a2b4b] text-base">{row.roll}</td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full flex items-center justify-center font-black text-xs bg-[#eef2ff] text-[#3f51b5] border border-outline-variant/10 shrink-0">
                                                {row.initials}
                                            </div>
                                            <div className="font-extrabold text-[#1a2b4b] text-sm leading-tight max-w-[120px]">{row.name.replace(' ', '\n')}</div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 font-semibold text-on-surface-variant text-xs tracking-wider leading-tight w-24">
                                        {row.studentId.split('-').map((part, i) => <div key={i}>{part}{i < 2 ? '-' : ''}</div>)}
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="bg-[#eef2ff] text-[#3f51b5] font-bold text-xs px-3 py-1.5 rounded-lg inline-block whitespace-nowrap">
                                            {row.seat.split(', ').map((part, i) => <div key={i}>{part}{i===0?',':''}</div>)}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center justify-center bg-[#f8fafd] rounded-full p-1 border border-outline-variant/30 w-fit mx-auto">
                                            <button 
                                                onClick={() => updateStatus(row.id, 'present')}
                                                className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${row.status === 'present' ? 'bg-[#064e3b] text-white shadow-sm' : 'text-on-surface-variant hover:bg-outline-variant/10'}`}
                                            >
                                                Present
                                            </button>
                                            <button 
                                                onClick={() => updateStatus(row.id, 'absent')}
                                                className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${row.status === 'absent' ? 'bg-[#dc2626] text-white shadow-sm' : 'text-on-surface-variant hover:bg-outline-variant/10'}`}
                                            >
                                                Absent
                                            </button>
                                            <button 
                                                onClick={() => updateStatus(row.id, 'leave')}
                                                className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${row.status === 'leave' ? 'bg-[#5e35b1] text-white shadow-sm' : 'text-on-surface-variant hover:bg-outline-variant/10'}`}
                                            >
                                                Leave
                                            </button>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <Button variant="ghost" size="icon" icon="more_vert" className="text-on-surface-variant hover:bg-surface-container-low" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-6 flex items-center justify-between text-[10px] font-bold text-on-surface-variant border-t border-outline-variant/10 bg-white rounded-b-3xl">
                    <div className="flex items-center gap-6">
                        <span>Showing 5 of 40 students</span>
                        <div className="flex items-center gap-2">
                            <span>Page Size:</span>
                            <span className="text-[#1a2b4b] font-extrabold">10</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Button variant="ghost" size="icon" icon="chevron_left" className="h-8 w-8 text-on-surface-variant hover:bg-[#f8fafd]" />
                        <div className="w-8 h-8 rounded-full bg-[#5e35b1] text-white flex items-center justify-center cursor-pointer shadow-md text-sm font-extrabold transition-transform hover:scale-105">1</div>
                        <div className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer text-[#1a2b4b] transition-colors text-sm font-extrabold">2</div>
                        <div className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer text-[#1a2b4b] transition-colors text-sm font-extrabold">3</div>
                        <span className="px-1 text-lg leading-none tracking-widest text-on-surface-variant">...</span>
                        <div className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer text-[#1a2b4b] transition-colors text-sm font-extrabold">8</div>
                        <Button variant="ghost" size="icon" icon="chevron_right" className="h-8 w-8 text-on-surface-variant hover:bg-[#f8fafd]" />
                    </div>
                </div>

                {/* FAB */}
                <div className="absolute right-8 bottom-28 w-14 h-14 bg-[#5e35b1] rounded-full flex items-center justify-center text-white shadow-xl cursor-pointer hover:scale-110 transition-transform">
                    <Icon name="cloud_sync" className="text-2xl" />
                </div>
            </Card>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 bg-[#4f46e5] text-white border-none shadow-xl rounded-3xl relative overflow-hidden flex flex-col justify-between min-h-[160px]">
                    <div className="flex items-center justify-between relative z-10">
                        <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-sm">
                            <Icon name="check_box" className="text-white" />
                        </div>
                        <Badge variant="surface" className="bg-white/20 text-white border-none text-[10px] font-bold uppercase tracking-widest px-3 py-1">Live Feed</Badge>
                    </div>
                    <div className="relative z-10 mt-4">
                        <div className="text-4xl font-extrabold font-headline mb-1">95.0%</div>
                        <div className="text-xs font-bold text-white/80 mb-4">Current Attendance Rate</div>
                        <div className="w-full bg-white/20 rounded-full h-1.5">
                            <div className="bg-white h-1.5 rounded-full" style={{ width: '95%' }}></div>
                        </div>
                    </div>
                </Card>

                <Card className="p-6 bg-white border border-outline-variant/10 shadow-sm rounded-3xl flex flex-col justify-between min-h-[160px]">
                    <div>
                        <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1.5">UPCOMING EXAM</h3>
                        <div className="text-sm font-extrabold text-[#1a2b4b] mb-2">Advanced Mathematics II</div>
                        <div className="flex items-center gap-2 text-xs font-bold text-on-surface-variant">
                            <Icon name="schedule" className="text-[14px]" /> Tomorrow, 09:30 AM
                        </div>
                    </div>
                    <Button variant="outline" className="w-full text-[#3f51b5] border-[#e0e7ff] hover:bg-[#eef2ff] font-bold text-xs py-2 mt-4">
                        View Prep Checklist
                    </Button>
                </Card>

                <Card className="p-6 bg-white border border-outline-variant/10 shadow-sm rounded-3xl flex flex-col justify-between min-h-[160px]">
                    <div>
                        <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">EXAM HALL CAPACITY</h3>
                        <div className="flex items-baseline gap-2 mb-6">
                            <span className="text-3xl font-extrabold text-[#1a2b4b]">40/60</span>
                            <span className="text-[10px] font-bold text-[#10b981]">+5 from last hr</span>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-[#3f51b5] mb-2">
                            <span>UTILIZATION</span>
                            <span>66%</span>
                        </div>
                        <div className="w-full bg-[#eef2ff] rounded-full h-1.5">
                            <div className="bg-[#3f51b5] h-1.5 rounded-full" style={{ width: '66%' }}></div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
