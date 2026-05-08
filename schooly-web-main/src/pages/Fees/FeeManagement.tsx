import { useState } from 'react';
import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Table, TableCell, TableRow } from '../../components/ui/Table';
import { EmptyState, ErrorState } from '../../components/ui/ErrorState';
import { TableSkeleton } from '../../components/ui/Skeleton';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { useFeeRecords, useFeeStats } from '../../hooks/useFees';
import { moduleFlags } from '../../lib/config/moduleFlags';
import { fallbackFeeRecords, fallbackFeeStats } from '../../lib/fallback/fees.fallback';
import type { ApiError } from '../../lib/api/errors';

export function FeeManagement() {
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');
    const debouncedSearch = useDebouncedValue(search, 350);
    const useApi = moduleFlags.feeInvoicesApi;

    const recordsQuery = useFeeRecords('1', {
        search: debouncedSearch || undefined,
        status: status || undefined,
        page: 0,
        size: 20,
    }, { enabled: useApi });
    const statsQuery = useFeeStats('1', { enabled: useApi });

    const records = useApi ? (recordsQuery.data?.items ?? fallbackFeeRecords) : fallbackFeeRecords;
    const stats = useApi ? (statsQuery.data ?? fallbackFeeStats) : fallbackFeeStats;

    return (
        <div className="space-y-10">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-on-surface tracking-tight font-headline mb-2">Fee Management</h1>
                    <p className="text-on-surface-variant font-medium">Monitoring and processing student financial commitments.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="surface" size="sm" icon="upload_file">Export to Excel</Button>
                    <Button size="sm" icon="send">Send Reminders</Button>
                </div>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Total Expected', value: `$${stats.totalExpected.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, icon: 'account_balance', variant: 'primary', period: 'Monthly' },
                    { label: 'Total Collected', value: `$${stats.totalCollected.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, icon: 'check_circle', variant: 'tertiary', growth: '+12%' },
                    { label: 'Partial Payments', value: `$${stats.partialAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, icon: 'pending_actions', variant: 'secondary', sub: `${stats.partialCount} Students` },
                    { label: 'Overdue Balance', value: `$${stats.overdueBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, icon: 'error', variant: 'error', alert: 'Urgent' },
                ].map((stat, idx) => (
                    <Card key={idx} className="p-6 border-none shadow-sm flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl ${stat.variant === 'primary' ? 'bg-primary/10 text-primary' : stat.variant === 'tertiary' ? 'bg-tertiary/10 text-tertiary' : stat.variant === 'secondary' ? 'bg-secondary/10 text-secondary' : 'bg-error/10 text-error'}`}>
                                <Icon name={stat.icon} />
                            </div>
                            {stat.period && <Badge variant="surface">{stat.period}</Badge>}
                            {stat.growth && <Badge variant="tertiary">{stat.growth}</Badge>}
                            {stat.sub && <span className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-wider">{stat.sub}</span>}
                            {stat.alert && <Badge variant="error">{stat.alert}</Badge>}
                        </div>
                        <div>
                            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">{stat.label}</p>
                            <h3 className="text-2xl font-black font-headline text-on-surface">{stat.value}</h3>
                        </div>
                    </Card>
                ))}
            </section>

            <Card className="p-8 border-none shadow-sm">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                            <Icon name="filter_list" />
                        </div>
                        <h2 className="text-xl font-bold font-headline text-on-surface">Search Filters</h2>
                    </div>
                    <div className="flex bg-surface-container rounded-full p-1 shadow-inner">
                        <Button size="sm" className="rounded-full px-6 bg-white text-primary shadow-sm hover:bg-white">All Students</Button>
                        <Button variant="ghost" size="sm" className="rounded-full px-6 text-on-surface-variant font-bold hover:text-on-surface">Due Fees Only</Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Class</label>
                        <select className="w-full bg-surface-container-low border-none rounded-xl py-4 px-6 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none">
                            <option>All Classes</option>
                            <option>Class 10 - A</option>
                            <option>Class 10 - B</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <Input label="Student Name / ID" value={search} onChange={e => setSearch(e.target.value)} placeholder="Ex: John Doe / #ST230" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Status</label>
                        <select
                            value={status}
                            onChange={e => setStatus(e.target.value)}
                            className="w-full bg-surface-container-low border-none rounded-xl py-4 px-6 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none"
                        >
                            <option value="">All</option>
                            <option value="OVERDUE">Overdue</option>
                            <option value="PAID">Paid</option>
                            <option value="PARTIAL">Partial</option>
                            <option value="PENDING">Pending</option>
                        </select>
                    </div>
                    <Button className="py-4" onClick={() => recordsQuery.refetch()}>Apply Filters</Button>
                </div>
            </Card>

            {useApi && recordsQuery.isError && (
                <ErrorState error={recordsQuery.error as ApiError} onRetry={() => recordsQuery.refetch()} />
            )}

            {useApi && recordsQuery.isLoading && <TableSkeleton rows={6} cols={7} />}

            {!recordsQuery.isLoading && records.length === 0 && (
                <EmptyState
                    icon="request_page"
                    title="No fee records found"
                    description="Try adjusting your search filters."
                />
            )}

            {!recordsQuery.isLoading && records.length > 0 && (
                <Card className="border-none shadow-sm overflow-hidden p-0">
                    <div className="px-8 py-6 flex items-center justify-between border-b border-surface-container">
                        <h2 className="text-xl font-bold font-headline text-on-surface">Student Records</h2>
                        <Button variant="ghost" size="sm" icon="print">Print Demand Bills</Button>
                    </div>
                    <Table headers={['Student Info', 'Total Fees', 'Amount Paid', 'Balance', 'Last Payment', 'Status', 'Actions']}>
                        {records.map((record) => (
                            <TableRow key={record.id}>
                                <TableCell>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl border-4 border-surface shadow-md overflow-hidden shrink-0">
                                            <img src={record.photoUrl} alt={record.studentName} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-on-surface leading-tight">{record.studentName}</p>
                                            <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-wider">ID: {record.admissionNumber} • Class {record.classGroupName}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right font-semibold text-on-surface">${record.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</TableCell>
                                <TableCell className="text-right font-bold text-tertiary">${record.paid.toLocaleString('en-US', { minimumFractionDigits: 2 })}</TableCell>
                                <TableCell className={`text-right font-black ${record.balance > 0 ? (record.status === 'OVERDUE' ? 'text-error' : 'text-secondary') : 'text-on-surface-variant/40'}`}>
                                    ${record.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </TableCell>
                                <TableCell className="text-xs font-medium text-on-surface-variant">{record.lastPayment}</TableCell>
                                <TableCell>
                                    <Badge variant={record.variant}>{record.status}</Badge>
                                </TableCell>
                                <TableCell className="text-center">
                                    <div className="flex items-center justify-center gap-1">
                                        <Button variant="ghost" size="icon" icon="history" className="text-on-surface-variant/40" />
                                        <Button variant="ghost" size="icon" icon="receipt" className="text-on-surface-variant/40" />
                                        <Button variant={record.status === 'OVERDUE' ? 'surface' : 'ghost'} size="icon" icon="payments" className={record.status === 'OVERDUE' ? 'text-primary bg-primary/10' : 'text-on-surface-variant/40'} />
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </Table>
                    <div className="px-8 py-6 bg-surface-container-low/30 flex items-center justify-between border-t border-surface-container">
                        <p className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest">
                            Showing {records.length} of {recordsQuery.data?.pagination?.total ?? records.length} Students
                        </p>
                        <div className="flex gap-2">
                            <Button variant="surface" size="icon" icon="chevron_left" className="h-10 w-10 min-w-0" />
                            <Button className="h-10 w-10 min-w-0 p-0">1</Button>
                            <Button variant="surface" className="h-10 w-10 min-w-0 p-0 text-on-surface">2</Button>
                            <Button variant="surface" className="h-10 w-10 min-w-0 p-0 text-on-surface">3</Button>
                            <Button variant="surface" size="icon" icon="chevron_right" className="h-10 w-10 min-w-0" />
                        </div>
                    </div>
                </Card>
            )}

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="p-8 border-none bg-primary/5 flex items-center gap-8">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                        <Icon name="campaign" className="text-4xl" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold font-headline text-primary mb-1">Automated Reminders</h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed mb-4">Set up automated SMS and email reminders for students with overdue balances exceeding $500.</p>
                        <Button variant="ghost" size="sm" className="p-0 h-auto font-black text-primary hover:bg-transparent underline">Configure Settings</Button>
                    </div>
                </Card>
                <Card className="p-8 border-none bg-secondary/5 flex items-center gap-8">
                    <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center text-secondary shrink-0">
                        <Icon name="auto_graph" className="text-4xl" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold font-headline text-secondary mb-1">Fee Forecasting</h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed mb-4">Based on current collection trends, you are expected to reach 95% collection rate by April 20th.</p>
                        <Button variant="ghost" size="sm" className="p-0 h-auto font-black text-secondary hover:bg-transparent underline">View Full Report</Button>
                    </div>
                </Card>
            </section>
        </div>
    );
}

