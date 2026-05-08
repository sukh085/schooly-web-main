import { useState } from 'react';
import { Icon } from '../../components/ui/Icon';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Table, TableRow, TableCell } from '../../components/ui/Table';
import { TableSkeleton, KpiSkeleton } from '../../components/ui/Skeleton';
import { ErrorState, EmptyState } from '../../components/ui/ErrorState';
import { useStudents } from '../../hooks/useStudents';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import type { ApiError } from '../../lib/api/errors';

export function StudentDirectory() {
    const [view, setView] = useState<'grid' | 'table'>('grid');
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebouncedValue(search, 350);

    const { data, isLoading, isError, error, refetch } = useStudents('1', {
        search: debouncedSearch || undefined,
        page: 0,
        size: 20,
    });

    const students = data?.items ?? [];
    const pagination = data?.pagination;

    return (
        <div className="space-y-10">
            {/* Page Header & View Toggle */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h3 className="text-4xl font-extrabold text-on-surface tracking-tight font-headline">Student Directory</h3>
                    <p className="text-on-surface-variant mt-2 font-medium">
                        {pagination ? `${pagination.total.toLocaleString()} enrolled students across all departments.` : 'Manage enrolled students.'}
                    </p>
                </div>
                <div className="flex items-center p-1.5 bg-surface-container-high rounded-2xl">
                    <button onClick={() => setView('grid')} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all ${view === 'grid' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}>
                        <Icon name="grid_view" /> Card View
                    </button>
                    <button onClick={() => setView('table')} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all ${view === 'table' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}>
                        <Icon name="list" /> Table View
                    </button>
                </div>
            </div>

            {/* Filters & Search */}
            <Card variant="surface" className="p-6 flex flex-col lg:flex-row gap-6 items-center border-none">
                <div className="flex flex-wrap items-center gap-4 flex-1">
                    <div className="relative flex-1 min-w-[200px]">
                        <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40 text-lg" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search by name or ID..."
                            className="w-full bg-white border-none rounded-xl pl-10 pr-4 py-3 text-sm font-medium shadow-sm focus:ring-2 focus:ring-primary/20 outline-none"
                        />
                    </div>
                    <select className="bg-white border-none rounded-xl px-4 py-3 text-sm font-semibold text-on-surface shadow-sm focus:ring-2 focus:ring-primary/20 min-w-[140px] outline-none">
                        <option>Class/Grade</option>
                        <option>Grade 9</option>
                        <option>Grade 10</option>
                        <option>Grade 11</option>
                    </select>
                </div>
                <div className="h-10 w-[1px] bg-outline-variant/30 hidden lg:block" />
                <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-2">Bulk Actions</span>
                    <Button variant="surface" size="sm" icon="ios_share">Export</Button>
                    <Button variant="secondary" size="sm" icon="trending_up">Promote</Button>
                </div>
            </Card>

            {/* Error State */}
            {isError && (
                <ErrorState error={error as ApiError} onRetry={() => refetch()} />
            )}

            {/* Loading State */}
            {isLoading && (
                view === 'grid'
                    ? <KpiSkeleton count={4} />
                    : <TableSkeleton rows={5} cols={7} />
            )}

            {/* Empty State */}
            {!isLoading && !isError && students.length === 0 && (
                <EmptyState
                    icon="person_search"
                    title="No students found"
                    description={search ? `No results for "${search}". Try a different name or ID.` : 'No students have been enrolled yet.'}
                    action={search ? <Button variant="surface" onClick={() => setSearch('')} icon="close">Clear Search</Button> : undefined}
                />
            )}

            {/* Card View */}
            {!isLoading && !isError && students.length > 0 && view === 'grid' && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
                    {students.map((student) => (
                        <Card key={student.id} className="group p-6 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 relative border border-transparent hover:border-primary/10 cursor-pointer">
                            <div className="absolute top-6 right-6 flex items-center gap-2">
                                <input className="rounded text-primary focus:ring-primary h-5 w-5 bg-surface-container-low border-none" type="checkbox" />
                                <Button variant="ghost" size="icon" icon="more_vert" />
                            </div>
                            <div className="flex flex-col items-center text-center">
                                <div className="relative mb-4">
                                    {student.photoUrl ? (
                                        <img className="w-24 h-24 rounded-full object-cover border-4 border-surface-container-low group-hover:border-primary/20 transition-all" src={student.photoUrl} alt={student.fullName} />
                                    ) : (
                                        <div className="w-24 h-24 rounded-full border-4 border-surface-container-low bg-primary/10 text-primary flex items-center justify-center text-3xl font-black">
                                            {student.fullName[0]}
                                        </div>
                                    )}
                                    {student.status === 'ACTIVE' && (
                                        <div className="absolute bottom-1 right-1 w-6 h-6 bg-tertiary-fixed rounded-full border-4 border-white flex items-center justify-center">
                                            <Icon name="check" fill className="text-[10px] text-on-tertiary-fixed-variant" />
                                        </div>
                                    )}
                                </div>
                                <h4 className="font-headline font-bold text-xl text-on-surface">{student.fullName}</h4>
                                <p className="text-sm font-semibold text-primary">{student.admissionNumber}</p>
                                <div className="flex gap-2 mt-4">
                                    <Badge variant="surface">{student.grade}</Badge>
                                    <Badge variant={student.statusVariant}>{student.status}</Badge>
                                </div>
                                <div className="w-full h-[1px] bg-surface-container mt-6 mb-5" />
                                <div className="w-full flex justify-between items-center text-left">
                                    <div>
                                        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Guardian</p>
                                        <p className="text-sm font-semibold text-on-surface">{student.guardianName || '—'}</p>
                                    </div>
                                    <Badge variant={student.statusVariant}>{student.status}</Badge>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* Table View */}
            {!isLoading && !isError && students.length > 0 && view === 'table' && (
                <Table headers={['Student', 'Admission No.', 'Grade', 'Guardian', 'Status', 'Actions']}>
                    {students.map((student) => (
                        <TableRow key={student.id}>
                            <TableCell className="flex items-center gap-3">
                                {student.photoUrl ? (
                                    <img className="w-8 h-8 rounded-full" src={student.photoUrl} alt="" />
                                ) : (
                                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">{student.fullName[0]}</div>
                                )}
                                <span className="font-bold">{student.fullName}</span>
                            </TableCell>
                            <TableCell className="font-medium text-primary">{student.admissionNumber}</TableCell>
                            <TableCell>{student.grade}</TableCell>
                            <TableCell className="text-on-surface-variant">{student.guardianName || '—'}</TableCell>
                            <TableCell><Badge variant={student.statusVariant}>{student.status}</Badge></TableCell>
                            <TableCell>
                                <Button variant="ghost" size="icon" icon="edit" />
                                <Button variant="ghost" size="icon" icon="visibility" />
                            </TableCell>
                        </TableRow>
                    ))}
                </Table>
            )}

            {/* Pagination */}
            {!isLoading && pagination && (
                <div className="mt-8 flex items-center justify-between bg-surface-container-low p-4 rounded-2xl">
                    <p className="text-sm font-medium text-on-surface-variant px-4">
                        Showing <span className="text-on-surface font-bold">{students.length}</span> of <span className="text-on-surface font-bold">{pagination.total.toLocaleString()}</span> students
                    </p>
                    <div className="flex gap-2">
                        <Button variant="surface" size="icon" icon="chevron_left" />
                        <Button variant="primary" size="icon" className="w-10 h-10">{(pagination.page + 1).toString()}</Button>
                        <Button variant="surface" size="icon" icon="chevron_right" />
                    </div>
                </div>
            )}
        </div>
    );
}
