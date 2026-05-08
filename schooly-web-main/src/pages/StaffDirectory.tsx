import { useMemo, useState } from 'react';
import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { TableSkeleton } from '../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../components/ui/ErrorState';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { useStaff, useStaffStats } from '../hooks/useStaff';
import { moduleFlags } from '../lib/config/moduleFlags';
import { fallbackStaffDirectory } from '../lib/fallback/staff.fallback';
import type { ApiError } from '../lib/api/errors';

export function StaffDirectory() {
    const [search, setSearch] = useState('');
    const [department, setDepartment] = useState('');
    const [status, setStatus] = useState('');
    const debouncedSearch = useDebouncedValue(search, 350);
    const useApi = moduleFlags.staffApi;

    const staffQuery = useStaff('1', {
        search: debouncedSearch || undefined,
        department: department || undefined,
        status: status || undefined,
        page: 0,
        size: 24,
    }, { enabled: useApi });
    const statsQuery = useStaffStats('1', { enabled: useApi });

    const members = useMemo(
        () => (useApi ? (staffQuery.data?.items ?? fallbackStaffDirectory) : fallbackStaffDirectory),
        [staffQuery.data?.items, useApi],
    );
    const stats = statsQuery.data;

    return (
        <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Staff Directory</h1>
                    <p className="text-on-surface-variant mt-2 max-w-md">Manage your institution's human capital. Filter by department, track attendance status, and manage profiles from a single curator view.</p>
                </div>
                <Button icon="person_add" className="px-8 py-4">Add Staff</Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-4 self-end">
                    <Input
                        icon="person_search"
                        placeholder="Search by name, ID or email..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                <div className="lg:col-span-6 flex flex-wrap gap-4 items-end">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">Department</label>
                        <select
                            value={department}
                            onChange={e => setDepartment(e.target.value)}
                            className="bg-surface-container-low border-none rounded-xl py-4 px-6 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none min-w-[160px]"
                        >
                            <option value="">All Departments</option>
                            <option value="Mathematics">Mathematics</option>
                            <option value="Sciences">Sciences</option>
                            <option value="Humanities">Humanities</option>
                            <option value="Administration">Administration</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">Status</label>
                        <select
                            value={status}
                            onChange={e => setStatus(e.target.value)}
                            className="bg-surface-container-low border-none rounded-xl py-4 px-6 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none"
                        >
                            <option value="">All Statuses</option>
                            <option value="ACTIVE">Active</option>
                            <option value="ON_LEAVE">On Leave</option>
                            <option value="INACTIVE">Inactive</option>
                        </select>
                    </div>
                </div>
                <div className="lg:col-span-2 flex justify-end items-end h-full">
                    <div className="bg-surface-container-high p-1 rounded-xl flex gap-1">
                        <Button variant="surface" size="icon" icon="grid_view" className="bg-white text-primary" />
                        <Button variant="ghost" size="icon" icon="table_rows" />
                    </div>
                </div>
            </div>

            {useApi && staffQuery.isError && (
                <ErrorState error={staffQuery.error as ApiError} onRetry={() => staffQuery.refetch()} />
            )}

            {useApi && staffQuery.isLoading && <TableSkeleton rows={6} cols={4} />}

            {!staffQuery.isLoading && members.length === 0 && (
                <EmptyState
                    icon="person_off"
                    title="No staff found"
                    description="Try adjusting your filters or search query."
                />
            )}

            {!staffQuery.isLoading && members.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {members.map((staff) => (
                        <Card key={staff.id} className="p-6 group relative overflow-hidden flex flex-col">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
                            <div className="flex items-start justify-between relative">
                                <div className="w-20 h-20 rounded-2xl overflow-hidden border-4 border-surface shadow-md">
                                    <img src={staff.photoUrl} alt={staff.fullName} className="w-full h-full object-cover" />
                                </div>
                                <Badge variant={staff.statusVariant}>{staff.status.replace('_', ' ')}</Badge>
                            </div>
                            <div className="mt-6 space-y-1 flex-1">
                                <h3 className="text-xl font-bold font-headline text-on-surface">{staff.fullName}</h3>
                                <p className="text-primary font-semibold text-sm">{staff.designation}</p>
                                <p className="text-on-surface-variant text-sm">{staff.department}</p>
                            </div>
                            <div className="mt-6 pt-6 border-t border-surface-container space-y-3">
                                <div className="flex items-center gap-3 text-on-surface-variant">
                                    <Icon name="mail" className="text-lg" />
                                    <span className="text-xs">{staff.email}</span>
                                </div>
                                <div className="flex items-center gap-3 text-on-surface-variant">
                                    <Icon name="call" className="text-lg" />
                                    <span className="text-xs">{staff.phone}</span>
                                </div>
                            </div>
                            <div className="mt-8 grid grid-cols-2 gap-3">
                                <Button variant="surface" className="text-xs py-3">View Profile</Button>
                                <Button className="text-xs py-3">Payslip</Button>
                            </div>
                            <Button variant="ghost" size="icon" icon="edit" className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Card>
                    ))}
                </div>
            )}

            <Card variant="surface" className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6 border-none">
                <div className="flex gap-8">
                    <div>
                        <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mb-1">Total Staff</p>
                        <p className="text-2xl font-black font-headline text-primary">{stats?.total ?? members.length}</p>
                    </div>
                    <div>
                        <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mb-1">On Leave</p>
                        <p className="text-2xl font-black font-headline text-secondary">{stats?.onLeave ?? members.filter(s => s.status === 'ON_LEAVE').length}</p>
                    </div>
                    <div>
                        <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mb-1">Departments</p>
                        <p className="text-2xl font-black font-headline text-on-surface">{stats?.departments ?? 0}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="surface" size="icon" icon="chevron_left" />
                    <Button className="w-10 h-10 min-w-0 p-0">1</Button>
                    <Button variant="surface" className="w-10 h-10 min-w-0 p-0">2</Button>
                    <Button variant="surface" className="w-10 h-10 min-w-0 p-0">3</Button>
                    <Button variant="surface" size="icon" icon="chevron_right" />
                </div>
            </Card>
        </div>
    );
}
