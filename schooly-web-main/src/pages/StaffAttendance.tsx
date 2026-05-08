import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const leaveRequests = [
    {
        name: 'Sarah Miller',
        department: 'Secondary Mathematics',
        type: 'Sick Leave',
        dates: 'Oct 26 - Oct 28 (3 days)',
        reason: '"Severe migraine, advised rest by physician."',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASV3EnL0DREW9xgTN77FoHKXae1jLsa5eb0hVggXH31eTjZ8WjlJfvcH0icLTEN4-YRI2WiHyfR1W56KwCA27NDUIOMs1jMrSS_1_g5T7gmsIngq9H5bqLnPHFMVJOqZm24iviyzvTnB__sltapGmu3VyC_wgDX8u0JzTkUc6mwn3VqoDfv8P7XAm6Uht2eDkmw_-alxgs_jXzgMkIXTJT-CdrqOJFEE0ZCN0ABMdWSvD_wKTfTGd2voDjl26ruK9OymGXl7ZU8Nbh',
        variant: 'secondary' as const,
    },
    {
        name: 'James Wilson',
        department: 'Administrative Office',
        type: 'Personal',
        dates: 'Oct 30 (1 day)',
        reason: '"Family event attendance."',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsoPO5-q0XTynPQHljzDHBUr6IBNW9yV5565W3FcIe3jnF7p8uS9ymtuy6eDUTTcAjZRyGyJ_DpY9o4q3As7ActlF76fWO64PsR_CMGwj4uRvLqhCy17kmtEyia9anncVfaZdVrFT50xzZPmt1e2K-0h5Bv5q1sy7U47gWaUad9IVPbpLZ_x3OYRE5ToJqutSaYEK-aaHwJh--dw5pv5GIMnfUeKPi8CNBIGo6BUph2ZSRKasafKphly6eCByY00pBAYVmlweYtQM3',
        variant: 'primary' as const,
    }
];

const attendanceLog = [
    { time: '08:30 AM', event: 'Check-in: Robert Chen', department: 'Physical Education', status: 'On Time', variant: 'tertiary' as const },
    { time: '09:15 AM', event: 'Check-in: Emily Watson', department: 'Fine Arts', status: 'Late', variant: 'error' as const },
    { time: '05:05 PM', event: 'Check-out: Robert Chen', details: '8h 35m total', status: 'Completed', variant: 'surface' as const },
];

const staffAttendance = [
    { name: 'Arthur Morgan', initial: 'AM', dept: 'History', in: '07:55 AM', out: '04:30 PM', hours: '8.5 hrs', status: 'PRESENT', variant: 'tertiary' as const },
    { name: 'Sadie Davis', initial: 'SD', dept: 'Science', in: '09:12 AM', out: '--:--', hours: '--', status: 'LATE', variant: 'secondary' as const },
    { name: 'John Marston', initial: 'JM', dept: 'IT Dept', in: '--:--', out: '--:--', hours: '--', status: 'ABSENT', variant: 'error' as const },
];

export function StaffAttendance() {
    return (
        <div className="space-y-10">
            {/* Filters & Quick Actions */}
            <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex flex-wrap gap-3">
                    <Badge variant="surface" className="px-4 py-2 bg-surface-container-low text-on-surface-variant normal-case">
                        <Icon name="filter_list" className="mr-2" /> Grade: Senior Secondary
                    </Badge>
                    <Badge variant="surface" className="px-4 py-2 bg-surface-container-low text-on-surface-variant normal-case">
                        Dept: Humanities
                    </Badge>
                    <Badge variant="surface" className="px-4 py-2 bg-surface-container-low text-on-surface-variant normal-case">
                        <Icon name="calendar_month" className="mr-2" /> Today, 24 Oct 2023
                    </Badge>
                </div>
                <Button icon="add_circle">Manual Entry</Button>
            </section>

            {/* Summary Stats */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Present Today', value: '142', icon: 'check_circle', variant: 'tertiary', growth: '+4% from avg' },
                    { label: 'Absent', value: '8', icon: 'cancel', variant: 'error' },
                    { label: 'Late Arrival', value: '15', icon: 'schedule', variant: 'secondary' },
                    { label: 'On Leave', value: '4', icon: 'beach_access', variant: 'surface' },
                ].map((stat, idx) => (
                    <Card key={idx} className="p-6 h-40 flex flex-col justify-between hover:bg-surface-container transition-colors border-none shadow-sm group">
                        <div className="flex justify-between items-start">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${stat.variant === 'tertiary' ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant' : stat.variant === 'error' ? 'bg-error/10 text-error' : stat.variant === 'secondary' ? 'bg-secondary-fixed text-on-secondary-fixed-variant' : 'bg-surface-container text-primary'}`}>
                                <Icon name={stat.icon} />
                            </div>
                            {stat.growth && <span className="text-[10px] font-bold text-tertiary">{stat.growth}</span>}
                        </div>
                        <div>
                            <p className="text-4xl font-extrabold text-on-surface font-headline leading-tight">{stat.value}</p>
                            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">{stat.label}</p>
                        </div>
                    </Card>
                ))}
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Pending Leave Requests */}
                <section className="lg:col-span-7 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <div>
                            <h3 className="text-xl font-bold text-on-surface font-headline">Pending Leave Requests</h3>
                            <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">Requires immediate action</p>
                        </div>
                        <Button variant="ghost" size="sm" className="text-primary font-bold">View All</Button>
                    </div>
                    <div className="space-y-4">
                        {leaveRequests.map((request, idx) => (
                            <Card key={idx} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 group border-slate-100/50 hover:shadow-md transition-all">
                                <div className="flex items-center gap-4 shrink-0">
                                    <img src={request.image} alt={request.name} className="w-12 h-12 rounded-full object-cover border-2 border-surface shadow-sm" />
                                    <div>
                                        <h4 className="font-bold text-on-surface leading-tight">{request.name}</h4>
                                        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{request.department}</p>
                                    </div>
                                </div>
                                <div className="flex-1 px-4 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Badge variant={request.variant} className="text-[10px]">{request.type}</Badge>
                                        <span className="text-[10px] font-bold text-on-surface-variant/40 uppercase truncate">{request.dates}</span>
                                    </div>
                                    <p className="text-xs text-on-surface italic truncate">{request.reason}</p>
                                </div>
                                <div className="flex gap-2 shrink-0">
                                    <Button variant="surface" size="icon" icon="close" className="bg-error/10 text-error hover:bg-error/20 h-10 w-10 min-w-0" />
                                    <Button variant="surface" size="icon" icon="done" className="bg-tertiary/10 text-tertiary hover:bg-tertiary/20 h-10 w-10 min-w-0" />
                                </div>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Recent Logs */}
                <section className="lg:col-span-5 space-y-6">
                    <h3 className="text-xl font-bold text-on-surface font-headline px-2">Recent Logs</h3>
                    <Card className="p-8 border-none bg-surface-container-low/50 relative overflow-hidden">
                        <div className="space-y-8 relative">
                            {attendanceLog.map((log, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <div className="flex flex-col items-center shrink-0">
                                        <div className={`w-2 h-2 rounded-full mt-2 ${log.variant === 'tertiary' ? 'bg-tertiary' : log.variant === 'error' ? 'bg-error' : 'bg-on-surface-variant/40'}`}></div>
                                        {idx !== attendanceLog.length - 1 && <div className="w-px h-16 bg-outline-variant/40 my-1"></div>}
                                    </div>
                                    <div className="flex-1">
                                        <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${log.variant === 'tertiary' ? 'text-tertiary' : log.variant === 'error' ? 'text-error' : 'text-on-surface-variant/40'}`}>{log.time}</p>
                                        <p className="text-sm font-bold text-on-surface leading-tight">{log.event}</p>
                                        <p className="text-xs text-on-surface-variant/60">{log.department || log.details}</p>
                                    </div>
                                    {log.status !== 'Completed' && <Badge variant={log.variant} className="text-[10px]">{log.status}</Badge>}
                                </div>
                            ))}
                        </div>
                        <Button variant="surface" className="w-full mt-8 bg-white/50 border-dashed border-outline-variant text-[10px] font-black tracking-widest uppercase">Download Full Log (.CSV)</Button>
                    </Card>
                </section>
            </div>

            {/* Staff Attendance Registry */}
            <section className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between px-2 gap-4">
                    <h3 className="text-xl font-bold text-on-surface font-headline">Staff Attendance Registry</h3>
                    <Input icon="search" placeholder="Search staff name..." className="w-full md:w-72" />
                </div>
                <Card className="border-none shadow-sm overflow-hidden p-0">
                    <Table headers={['Staff Member', 'Department', 'Clock In', 'Clock Out', 'Work Hours', 'Status']}>
                        {staffAttendance.map((staff, idx) => (
                            <TableRow key={idx}>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${idx % 3 === 0 ? 'bg-primary/10 text-primary' : idx % 3 === 1 ? 'bg-secondary/10 text-secondary' : 'bg-on-surface-variant/10 text-on-surface-variant'}`}>
                                            {staff.initial}
                                        </div>
                                        <span className="font-bold text-on-surface">{staff.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-xs font-bold text-on-surface-variant/60 uppercase">{staff.dept}</TableCell>
                                <TableCell className="text-sm font-medium">{staff.in}</TableCell>
                                <TableCell className="text-sm font-medium">{staff.out}</TableCell>
                                <TableCell className="text-sm font-medium text-center">{staff.hours}</TableCell>
                                <TableCell className="text-right">
                                    <Badge variant={staff.variant}>{staff.status}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </Table>
                </Card>
            </section>
        </div>
    );
}
