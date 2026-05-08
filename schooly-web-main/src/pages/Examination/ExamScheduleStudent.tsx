import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Table, TableRow, TableCell } from '../../components/ui/Table';

export default function ExamScheduleStudent() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <nav className="flex items-center gap-2 text-on-surface-variant text-xs mb-2 uppercase font-bold tracking-wider">
                        <span>EXAMINATION</span>
                        <Icon name="chevron_right" className="text-[10px]" />
                        <span className="text-primary">SCHEDULE</span>
                    </nav>
                    <h1 className="text-3xl font-extrabold font-headline text-on-surface">Exam Schedule</h1>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="surface" size="md" icon="cloud_upload" className="bg-white rounded-full">Bulk Add</Button>
                    <Button variant="primary" size="md" icon="add" className="bg-primary text-white rounded-full shadow-md">Add Schedule</Button>
                </div>
            </header>

            {/* Filter and Table Card */}
            <Card className="p-0 overflow-hidden shadow-sm border border-outline-variant/10">
                {/* Filter Section */}
                <div className="p-4 border-b border-outline-variant/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative w-full md:w-80">
                        <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                        <input
                            type="text"
                            placeholder="Search subject..."
                            className="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant/30 rounded-full focus:ring-2 focus:ring-primary/20 outline-none text-sm text-on-surface"
                        />
                    </div>
                    <div className="flex items-center gap-4 text-sm overflow-x-auto">
                        <div className="flex items-center gap-2 font-bold text-on-surface-variant uppercase text-[10px] tracking-wider whitespace-nowrap">
                            CLASS:
                            <div className="flex items-center gap-1 bg-surface-container-lowest border border-outline-variant/30 px-3 py-1.5 rounded-full text-on-surface normal-case cursor-pointer text-sm">
                                All Classes <Icon name="expand_more" className="text-sm" />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 font-bold text-on-surface-variant uppercase text-[10px] tracking-wider whitespace-nowrap">
                            SECTION:
                            <div className="flex items-center gap-1 bg-surface-container-lowest border border-outline-variant/30 px-3 py-1.5 rounded-full text-on-surface normal-case cursor-pointer text-sm">
                                All Sections <Icon name="expand_more" className="text-sm" />
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" icon="filter_list" className="text-on-surface-variant shrink-0" />
                        <Button variant="ghost" size="icon" icon="refresh" className="text-on-surface-variant shrink-0" />
                    </div>
                </div>

                <Table headers={['SUBJECT', 'DATE', 'START TIME', 'END TIME', 'ROOM', 'FULL MARKS', 'PASSING', '']} className="border-none rounded-none shadow-none">
                    {/* Rows */}
                    {[
                        { subject: 'Mathematics', icon: 'functions', iconColor: 'text-primary', iconBg: 'bg-primary/10', date: 'May\n15,\n2024', startTime: '09:00 AM', endTime: '12:00 PM', room: 'Hall A-102', fullMarks: 100, passing: 35 },
                        { subject: 'Physics', icon: 'science', iconColor: 'text-secondary', iconBg: 'bg-secondary/10', date: 'May\n17,\n2024', startTime: '02:00 PM', endTime: '05:00 PM', room: 'Lab 3', fullMarks: 75, passing: 25 },
                        { subject: 'Literature', icon: 'menu_book', iconColor: 'text-error', iconBg: 'bg-error/10', date: 'May\n18,\n2024', startTime: '09:00 AM', endTime: '12:00 PM', room: 'Room 402', fullMarks: 100, passing: 35 },
                        { subject: 'Biology', icon: 'biotech', iconColor: 'text-tertiary', iconBg: 'bg-tertiary/10', date: 'May\n20,\n2024', startTime: '11:00 AM', endTime: '02:00 PM', room: 'Main\nAuditorium', fullMarks: 100, passing: 35 },
                    ].map((row, idx) => (
                        <TableRow key={idx}>
                            <TableCell className="font-bold">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${row.iconBg} ${row.iconColor}`}>
                                        <Icon name={row.icon} />
                                    </div>
                                    <span className="text-on-surface">{row.subject}</span>
                                </div>
                            </TableCell>
                            <TableCell className="whitespace-pre-line text-xs font-semibold text-on-surface-variant leading-relaxed">
                                {row.date}
                            </TableCell>
                            <TableCell>
                                <Badge variant="success" className="bg-[#e6f4ea] text-[#137333] whitespace-nowrap"><Icon name="schedule" className="text-[10px] mr-1"/>{row.startTime}</Badge>
                            </TableCell>
                            <TableCell>
                                <Badge variant="surface" className="bg-surface-container-low text-on-surface-variant whitespace-nowrap">{row.endTime}</Badge>
                            </TableCell>
                            <TableCell className="whitespace-pre-line font-bold text-on-surface-variant">
                                {row.room}
                            </TableCell>
                            <TableCell className="font-extrabold text-on-surface text-base">
                                {row.fullMarks}
                            </TableCell>
                            <TableCell className="font-extrabold text-primary text-base">
                                {row.passing}
                            </TableCell>
                            <TableCell>
                                <Button variant="ghost" size="icon" icon="more_vert" className="text-on-surface-variant" />
                            </TableCell>
                        </TableRow>
                    ))}
                </Table>

                {/* Pagination */}
                <div className="p-4 flex items-center justify-between text-xs font-bold text-on-surface-variant border-t border-outline-variant/10">
                    <span>Showing 1 to 4 of 24 results</span>
                    <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" icon="chevron_left" className="h-8 w-8 text-on-surface-variant" />
                        <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center cursor-pointer shadow-md">1</div>
                        <div className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer text-on-surface transition-colors">2</div>
                        <div className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center cursor-pointer text-on-surface transition-colors">3</div>
                        <Button variant="ghost" size="icon" icon="chevron_right" className="h-8 w-8 text-on-surface-variant" />
                    </div>
                </div>
            </Card>

            {/* Stats Summary Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 border border-outline-variant/10 shadow-sm relative overflow-hidden group">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Upcoming Exams</h3>
                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                            <Icon name="notifications" className="text-sm" />
                        </div>
                    </div>
                    <div className="text-4xl font-extrabold font-headline mb-2 text-on-surface">12</div>
                    <div className="flex items-center gap-1 text-xs font-bold text-tertiary">
                        <Icon name="trending_up" className="text-sm" />
                        Next 7 Days
                    </div>
                </Card>

                <Card className="p-6 border border-outline-variant/10 shadow-sm relative overflow-hidden group">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Total Subjects</h3>
                        <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center">
                            <Icon name="subject" className="text-sm" />
                        </div>
                    </div>
                    <div className="text-4xl font-extrabold font-headline mb-2 text-on-surface">42</div>
                    <div className="text-xs font-bold text-on-surface-variant">
                        Across all grades
                    </div>
                </Card>

                <Card className="p-6 border border-outline-variant/10 shadow-sm relative overflow-hidden group">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Venue Capacity</h3>
                        <div className="w-8 h-8 rounded-full bg-[#ff7b00]/10 text-[#ff7b00] flex items-center justify-center">
                            <Icon name="domain" className="text-sm" />
                        </div>
                    </div>
                    <div className="text-4xl font-extrabold font-headline mb-2 text-on-surface">88%</div>
                    <div className="w-full bg-surface-container-low rounded-full h-1.5 mt-2">
                        <div className="bg-[#ff7b00] h-1.5 rounded-full" style={{ width: '88%' }}></div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
