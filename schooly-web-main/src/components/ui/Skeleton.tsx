import { clsx } from 'clsx';

interface SkeletonProps {
    className?: string;
    variant?: 'text' | 'circular' | 'rect';
}

function Base({ className }: { className?: string }) {
    return (
        <div className={clsx('animate-pulse bg-surface-container-high rounded-lg', className)} />
    );
}

export function Skeleton({ className, variant = 'rect' }: SkeletonProps) {
    if (variant === 'circular') return <Base className={clsx('rounded-full', className)} />;
    if (variant === 'text') return <Base className={clsx('h-4 w-3/4', className)} />;
    return <Base className={className} />;
}

/** Pre-built skeleton matching the card layout used across the ERP */
export function CardSkeleton({ rows = 3 }: { rows?: number }) {
    return (
        <div className="bg-white rounded-2xl p-8 space-y-4 border border-outline-variant/10">
            <Skeleton variant="text" className="w-1/3 h-5" />
            {Array.from({ length: rows }).map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                    <Skeleton variant="circular" className="w-10 h-10 shrink-0" />
                    <div className="flex-1 space-y-2">
                        <Skeleton variant="text" className="w-2/3" />
                        <Skeleton variant="text" className="w-1/3 h-3" />
                    </div>
                </div>
            ))}
        </div>
    );
}

/** Pre-built skeleton for table rows */
export function TableSkeleton({ rows = 5, cols = 5 }: { rows?: number; cols?: number }) {
    return (
        <div className="space-y-3">
            {Array.from({ length: rows }).map((_, i) => (
                <div key={i} className="flex gap-4 items-center py-3 px-4 bg-white rounded-xl">
                    {Array.from({ length: cols }).map((_, j) => (
                        <Skeleton key={j} variant="text" className={j === 0 ? 'w-1/4' : j === cols - 1 ? 'w-16' : 'w-1/6'} />
                    ))}
                </div>
            ))}
        </div>
    );
}

/** KPI row skeleton */
export function KpiSkeleton({ count = 3 }: { count?: number }) {
    return (
        <div className={`grid grid-cols-1 md:grid-cols-${count} gap-6`}>
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-8 space-y-4 border border-outline-variant/10">
                    <Skeleton variant="circular" className="w-10 h-10" />
                    <Skeleton variant="text" className="w-1/2 h-3" />
                    <Skeleton variant="text" className="w-1/3 h-8" />
                </div>
            ))}
        </div>
    );
}
