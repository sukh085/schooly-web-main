import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Table, TableRow, TableCell } from '../../components/ui/Table';

export function AttendanceAnalytics() {
    return (
        <div className="space-y-10">
            {/* KPI Section */}
            <section className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6">
                <Card className="lg:col-span-4 p-8 flex flex-col justify-between overflow-hidden relative group">
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-6">
                            <span className="p-3 bg-primary/10 text-primary rounded-xl">
                                <Icon name="groups" fill />
                            </span>
                            <Badge variant="tertiary">+2.4% vs LW</Badge>
                        </div>
                        <h3 className="text-on-surface-variant text-sm font-semibold mb-1 uppercase tracking-wider">Avg. Daily Attendance</h3>
                        <div className="text-5xl font-extrabold text-on-surface">94.8%</div>
                    </div>
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>
                </Card>

                <Card className="lg:col-span-3 p-8 group">
                    <div className="flex justify-between items-start mb-6">
                        <span className="p-3 bg-secondary/10 text-secondary rounded-xl">
                            <Icon name="time_to_leave" fill />
                        </span>
                    </div>
                    <h3 className="text-on-surface-variant text-sm font-semibold mb-1 uppercase tracking-wider">Leaves Pending</h3>
                    <div className="text-4xl font-extrabold text-on-surface">12</div>
                    <p className="text-xs text-on-surface-variant mt-2 font-medium">8 staff • 4 students</p>
                </Card>

                <Card className="lg:col-span-3 p-8 group">
                    <div className="flex justify-between items-start mb-6">
                        <span className="p-3 bg-error/10 text-error rounded-xl">
                            <Icon name="schedule" fill />
                        </span>
                        <Badge variant="error">+14%</Badge>
                    </div>
                    <h3 className="text-on-surface-variant text-sm font-semibold mb-1 uppercase tracking-wider">Late Arrivals</h3>
                    <div className="text-4xl font-extrabold text-on-surface">8.2%</div>
                    <p className="text-xs text-on-surface-variant mt-2 font-medium">Avg. delay: 14 mins</p>
                </Card>

                <Card className="lg:col-span-2 p-6 bg-gradient-to-br from-primary to-primary-container text-white flex flex-col justify-center items-center text-center shadow-xl shadow-primary/30 border-none">
                    <div className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Live Now</div>
                    <div className="text-4xl font-extrabold">1,402</div>
                    <div className="text-[10px] mt-2 bg-white/20 px-3 py-1 rounded-full">92% On Campus</div>
                </Card>
            </section>

            {/* Analytics & Presence */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 space-y-6">
                    <div className="flex justify-between items-end">
                        <div>
                            <h2 className="text-2xl font-bold text-on-surface tracking-tight">Attendance Trends</h2>
                            <p className="text-on-surface-variant text-sm">Historical lookback over the last 30 academic days</p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="surface" size="sm">Weekly</Button>
                            <Button size="sm">Monthly</Button>
                        </div>
                    </div>
                    <Card className="p-8">
                        <div className="h-64 flex items-end gap-3 pb-4">
                            {[60, 75, 85, 40, 95, 70, 82, 90, 65, 55, 88, 92].map((h, i) => (
                                <div key={i} className={`flex-1 rounded-t-lg transition-all relative group ${h > 90 ? 'bg-primary' : 'bg-surface-container hover:bg-primary/20'}`} style={{ height: `${h}%` }}>
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-on-surface text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{h}%</div>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between text-[10px] font-bold text-on-surface-variant border-t border-outline-variant/20 pt-4 uppercase tracking-tighter">
                            <span>01 Oct</span>
                            <span>10 Oct</span>
                            <span>20 Oct</span>
                            <span>30 Oct</span>
                        </div>
                    </Card>
                </div>

                <div className="lg:col-span-4 space-y-6">
                    <h2 className="text-2xl font-bold text-on-surface tracking-tight">Real-time Presence</h2>
                    <Card className="p-6 space-y-6">
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-semibold text-on-surface">Staff Active</span>
                                <span className="text-xs font-bold text-tertiary">142/150</span>
                            </div>
                            <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                                <div className="h-full bg-tertiary w-[94.6%] rounded-full"></div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-semibold text-on-surface">Student Presence</span>
                                <span className="text-xs font-bold text-primary">1,260/1,380</span>
                            </div>
                            <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                                <div className="h-full bg-primary w-[91.3%] rounded-full"></div>
                            </div>
                        </div>
                        <div className="pt-4 border-t border-outline-variant/20">
                            <h4 className="text-xs font-bold text-on-surface-variant uppercase mb-4">Recent Alerts</h4>
                            <div className="space-y-3">
                                <div className="flex gap-3 items-center">
                                    <div className="w-2 h-2 rounded-full bg-error"></div>
                                    <div className="text-xs">
                                        <span className="font-bold">Math Dept.</span> marked 15% late arrivals today.
                                    </div>
                                </div>
                                <div className="flex gap-3 items-center">
                                    <div className="w-2 h-2 rounded-full bg-secondary"></div>
                                    <div className="text-xs">
                                        <span className="font-bold">Admin Office</span> - 3 leave requests pending.
                                    </div>
                                </div>
                            </div>
                        </div>
                        <Button variant="surface" className="w-full">View Full Distribution</Button>
                    </Card>
                </div>
            </section>

            {/* Grade-wise Table */}
            <section className="space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-on-surface tracking-tight">Grade-wise Attendance</h2>
                    <Button variant="ghost" icon="download" size="sm">Export Detailed Report</Button>
                </div>
                <Table headers={['Grade / Department', 'Total Capacity', 'Avg. Attendance', 'Late Frequency', 'Performance', 'Action']}>
                    {[
                        { name: 'Grade 12 - Science', capacity: 180, avg: '98.2%', late: '2.1%', variant: 'tertiary' as const },
                        { name: 'Grade 10 - Arts', capacity: 150, avg: '91.5%', late: '5.4%', variant: 'primary' as const },
                        { name: 'Grade 08 - General', capacity: 210, avg: '84.2%', late: '12.8%', variant: 'error' as const },
                        { name: 'Staff - Academic', capacity: 85, avg: '94.0%', late: '4.2%', variant: 'secondary' as const },
                    ].map((item, idx) => (
                        <TableRow key={idx}>
                            <TableCell className="font-bold">{item.name}</TableCell>
                            <TableCell>{item.capacity}</TableCell>
                            <TableCell>
                                <Badge variant={item.variant}>{item.avg}</Badge>
                            </TableCell>
                            <TableCell>{item.late}</TableCell>
                            <TableCell>
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((_, i) => (
                                        <div key={i} className={`w-6 h-6 rounded ${item.variant === 'tertiary' ? 'bg-tertiary-container' : item.variant === 'primary' ? 'bg-primary-container' : item.variant === 'error' ? 'bg-error-container' : 'bg-secondary-container'}`} style={{ opacity: i > 3 ? 0.6 : 1 }}></div>
                                    ))}
                                </div>
                            </TableCell>
                            <TableCell>
                                <Button variant="ghost" size="icon" icon="more_vert" />
                            </TableCell>
                        </TableRow>
                    ))}
                </Table>
            </section>
        </div>
    );
}
