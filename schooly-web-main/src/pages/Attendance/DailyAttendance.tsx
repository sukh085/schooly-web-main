import { useEffect, useMemo, useState } from 'react';
import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table, TableCell, TableRow } from '../../components/ui/Table';
import { ErrorState } from '../../components/ui/ErrorState';
import { TableSkeleton } from '../../components/ui/Skeleton';
import { moduleFlags } from '../../lib/config/moduleFlags';
import { fallbackDailyAttendance } from '../../lib/fallback/attendance.fallback';
import { useAttendance, useAttendanceSummaryToday, useBulkMarkAttendance } from '../../hooks/useAttendance';
import type { ApiError } from '../../lib/api/errors';

type UiStatus = 'present' | 'absent' | 'late' | 'half-day';

interface UiStudentAttendance {
    id: string;
    roll: string;
    studentId: number;
    name: string;
    admissionNo: string;
    status: UiStatus;
    time: string;
}

const statusToApi = (status: UiStatus): 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED' => {
    if (status === 'present') return 'PRESENT';
    if (status === 'absent') return 'ABSENT';
    if (status === 'late') return 'LATE';
    return 'EXCUSED';
};

const statusFromApi = (status: string): UiStatus => {
    if (status === 'PRESENT') return 'present';
    if (status === 'ABSENT') return 'absent';
    if (status === 'LATE') return 'late';
    return 'half-day';
};

const fallbackAttendanceRows: UiStudentAttendance[] = fallbackDailyAttendance.map(row => ({
    ...row,
    status: row.status as UiStatus,
}));

export function DailyAttendance() {
    const [attendanceMode, setAttendanceMode] = useState('manual');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [studentList, setStudentList] = useState<UiStudentAttendance[]>([]);
    const useApi = moduleFlags.attendanceApi;

    const attendanceQuery = useAttendance('1', selectedDate, '2', { enabled: useApi });
    const summaryQuery = useAttendanceSummaryToday('1', { enabled: useApi });
    const bulkMutation = useBulkMarkAttendance();

    useEffect(() => {
        if (!useApi) {
            setStudentList(fallbackAttendanceRows);
            return;
        }

        const mapped = (attendanceQuery.data ?? []).map((row, index) => ({
            id: row.id,
            roll: String(index + 1).padStart(3, '0'),
            studentId: Number(row.studentId),
            name: row.studentName ?? `Student ${index + 1}`,
            admissionNo: `#${row.studentId}`,
            status: statusFromApi(row.status),
            time: row.status === 'ABSENT' ? '' : '08:00 AM',
        }));
        setStudentList(mapped.length > 0 ? mapped : fallbackAttendanceRows);
    }, [attendanceQuery.data, useApi]);

    const stats = useMemo(() => {
        const total = studentList.length;
        const present = studentList.filter(s => s.status === 'present').length;
        const absent = studentList.filter(s => s.status === 'absent').length;
        const other = total - (present + absent);
        const rate = total === 0 ? 0 : Math.round((present / total) * 100);
        return { total, present, absent, other, rate };
    }, [studentList]);

    const toggleStatus = (roll: string, status: UiStatus) => {
        setStudentList(prev => prev.map(s => s.roll === roll ? {
            ...s,
            status,
            time: status === 'present'
                ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : (status === 'absent' ? '' : s.time),
        } : s));
    };

    const markAllPresent = () => {
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setStudentList(prev => prev.map(s => ({ ...s, status: 'present', time: now })));
    };

    const submitAttendance = async () => {
        if (!useApi) return;
        await bulkMutation.mutateAsync({
            schoolId: 1,
            classGroupId: 2,
            date: selectedDate,
            records: studentList.map(row => ({
                studentId: row.studentId,
                status: statusToApi(row.status),
            })),
        });
    };

    return (
        <div className="flex-1 flex flex-col gap-8 pb-32">
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-black text-on-surface tracking-tight font-headline italic">Student Roll Call</h1>
                    <p className="text-on-surface-variant font-medium opacity-60">Manage daily attendance for your assigned sections.</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 bg-white/40 backdrop-blur-md p-2 rounded-2xl border border-surface-container shadow-sm">
                    <div className="flex flex-col px-6 border-r border-surface-container">
                        <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant/40">Grade</span>
                        <select className="bg-transparent border-none p-0 text-sm font-black text-primary focus:ring-0 cursor-pointer">
                            <option>Grade 10</option>
                            <option>Grade 11</option>
                        </select>
                    </div>
                    <div className="flex flex-col px-6 border-r border-surface-container">
                        <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant/40">Section</span>
                        <select className="bg-transparent border-none p-0 text-sm font-black text-primary focus:ring-0 cursor-pointer">
                            <option>Section A</option>
                            <option>Section B</option>
                        </select>
                    </div>
                    <div className="flex flex-col px-6 pr-8">
                        <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant/40">Date</span>
                        <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="bg-transparent border-none p-0 text-sm font-black text-primary focus:ring-0 cursor-pointer" />
                    </div>
                </div>
            </header>

            {useApi && attendanceQuery.isError && (
                <ErrorState error={attendanceQuery.error as ApiError} onRetry={() => attendanceQuery.refetch()} />
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <Card className="lg:col-span-5 p-8 flex flex-col justify-between gap-6 shadow-xl shadow-primary/5 border-none bg-white">
                    <div className="space-y-1">
                        <h3 className="font-black font-headline text-lg text-on-surface uppercase tracking-tight">Attendance Mode</h3>
                        <p className="text-[10px] text-on-surface-variant/40 font-black uppercase tracking-widest">Choose preferred marking method</p>
                    </div>
                    <div className="flex p-1.5 bg-surface-container-low rounded-[1.25rem]">
                        {[
                            { id: 'manual', icon: 'edit_note', label: 'Manual' },
                            { id: 'qr', icon: 'qr_code_scanner', label: 'QR Scan' },
                            { id: 'finger', icon: 'fingerprint', label: 'Biometric' },
                        ].map(mode => (
                            <button
                                key={mode.id}
                                onClick={() => setAttendanceMode(mode.id)}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl ${attendanceMode === mode.id ? 'bg-white text-primary shadow-lg shadow-primary/10' : 'text-on-surface-variant/40 hover:text-on-surface'}`}
                            >
                                <Icon name={mode.icon} className="text-lg" />
                                {mode.label}
                            </button>
                        ))}
                    </div>
                </Card>

                <Card className="lg:col-span-7 p-8 flex items-center justify-between shadow-xl shadow-primary/5 border-none bg-white">
                    <div className="space-y-1">
                        <h3 className="font-black font-headline text-lg text-on-surface uppercase tracking-tight">Quick Actions</h3>
                        <p className="text-[10px] text-on-surface-variant/40 font-black uppercase tracking-widest">Bulk updates for the entire class</p>
                    </div>
                    <div className="flex gap-4">
                        <Button variant="surface" icon="sms" className="rounded-2xl px-8 h-14 text-xs font-black uppercase tracking-widest">Send Absent SMS</Button>
                        <Button onClick={markAllPresent} icon="done_all" className="rounded-2xl px-10 h-14 text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 bg-gradient-to-br from-primary to-primary-container">Mark All Present</Button>
                    </div>
                </Card>
            </div>

            {useApi && attendanceQuery.isLoading ? (
                <TableSkeleton rows={6} cols={4} />
            ) : (
                <Card className="border-none shadow-xl shadow-primary/5 overflow-hidden p-0 bg-white rounded-[2.5rem]">
                    <Table headers={['Roll No', 'Student Name', 'Mark Attendance', 'Last Action']}>
                        {studentList.map((student) => (
                            <TableRow key={student.roll} className="hover:bg-primary/5 transition-colors group">
                                <TableCell className="px-10 py-6 font-black font-headline text-lg text-primary/40 group-hover:text-primary transition-colors">{student.roll}</TableCell>
                                <TableCell className="px-10 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center font-black text-primary border border-surface-container shadow-inner">
                                            {student.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div className="space-y-0.5">
                                            <p className="text-sm font-black text-on-surface">{student.name}</p>
                                            <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">Admission {student.admissionNo}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="px-10 py-6">
                                    <div className="flex justify-center items-center gap-3">
                                        {[
                                            { id: 'present', icon: 'check', color: 'bg-emerald-500', label: 'Present' },
                                            { id: 'absent', icon: 'close', color: 'bg-rose-500', label: 'Absent' },
                                            { id: 'late', icon: 'schedule', color: 'bg-amber-500', label: 'Late' },
                                            { id: 'half-day', icon: 'vertical_align_bottom', color: 'bg-indigo-500', label: 'Half-Day' },
                                        ].map(action => (
                                            <button
                                                key={action.id}
                                                title={action.label}
                                                onClick={() => toggleStatus(student.roll, action.id as UiStatus)}
                                                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${student.status === action.id ? `${action.color} text-white shadow-lg scale-110 ring-4 ring-white` : 'bg-surface-container-low text-on-surface-variant/20 hover:text-on-surface hover:bg-surface-container'}`}
                                            >
                                                <Icon name={action.icon} className="text-xl" />
                                            </button>
                                        ))}
                                    </div>
                                </TableCell>
                                <TableCell className="px-10 py-6 text-right">
                                    <span className={`text-[10px] font-black uppercase tracking-widest ${student.time ? 'text-on-surface-variant/40' : 'text-rose-500 animate-pulse'}`}>
                                        {student.time || 'Unmarked'}
                                    </span>
                                </TableCell>
                            </TableRow>
                        ))}
                    </Table>
                </Card>
            )}

            <footer className="fixed bottom-0 left-72 right-0 bg-white/80 backdrop-blur-2xl border-t border-surface-container px-12 py-8 flex items-center justify-between z-50 shadow-2xl">
                <div className="flex gap-16 items-center">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full border-[6px] border-emerald-500 border-r-transparent flex items-center justify-center shadow-lg shadow-emerald-500/10 active:rotate-45 transition-transform duration-700">
                            <span className="text-lg font-black font-headline text-on-surface tracking-tighter">{summaryQuery.data?.presentPercent ?? stats.rate}%</span>
                        </div>
                        <div className="space-y-0.5">
                            <p className="text-[10px] font-black text-on-surface uppercase tracking-widest">Attendance Rate</p>
                            <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.05em]">Today's Class Average</p>
                        </div>
                    </div>
                    <div className="flex gap-10">
                        <div className="text-center group cursor-default">
                            <p className="text-3xl font-black font-headline tracking-tighter text-tertiary group-hover:scale-110 transition-transform">{summaryQuery.data?.present ?? stats.present}</p>
                            <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mt-1">Present</p>
                        </div>
                        <div className="text-center group cursor-default">
                            <p className="text-3xl font-black font-headline tracking-tighter text-error group-hover:scale-110 transition-transform">{summaryQuery.data?.absent ?? stats.absent}</p>
                            <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mt-1">Absent</p>
                        </div>
                        <div className="text-center group cursor-default">
                            <p className="text-3xl font-black font-headline tracking-tighter text-secondary group-hover:scale-110 transition-transform">{summaryQuery.data?.late ?? stats.other}</p>
                            <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mt-1">Other</p>
                        </div>
                    </div>
                </div>
                <div className="flex gap-4">
                    {bulkMutation.isError && <ErrorState className="py-0" error={bulkMutation.error as ApiError} />}
                    <Button variant="ghost" className="text-xs font-black uppercase tracking-widest text-on-surface-variant/40 px-8">Discard Changes</Button>
                    <Button
                        onClick={submitAttendance}
                        disabled={!useApi || bulkMutation.isPending}
                        className="px-12 h-14 rounded-2xl text-sm font-black uppercase tracking-widest shadow-2xl shadow-primary/30"
                    >
                        {bulkMutation.isPending ? 'Submitting...' : 'Submit Attendance'}
                    </Button>
                </div>
            </footer>
        </div>
    );
}
