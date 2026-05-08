import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardApi } from '../lib/services/dashboard.api';
import { queryKeys } from '../lib/queryKeys';

const DEFAULT_SCHOOL_ID = '1';

interface DashboardQueryOptions {
    enabled?: boolean;
}

export function useDashboardKpis(schoolId = DEFAULT_SCHOOL_ID, options: DashboardQueryOptions = {}) {
    return useQuery({
        queryKey: queryKeys.dashboard.kpis(schoolId),
        queryFn: ({ signal }) => dashboardApi.getKpis(schoolId, { signal }),
        enabled: options.enabled ?? true,
        staleTime: 60_000,
    });
}

export function useDashboardChart(
    schoolId = DEFAULT_SCHOOL_ID,
    year = new Date().getFullYear(),
    options: DashboardQueryOptions = {},
) {
    return useQuery({
        queryKey: queryKeys.dashboard.chart(schoolId, year),
        queryFn: ({ signal }) => dashboardApi.getCollectionChart(schoolId, year, { signal }),
        enabled: options.enabled ?? true,
        staleTime: 300_000,
    });
}

export function useActivityFeed(size = 10, options: DashboardQueryOptions = {}) {
    return useQuery({
        queryKey: queryKeys.dashboard.feed(),
        queryFn: ({ signal }) => dashboardApi.getActivityFeed(size, { signal }),
        enabled: options.enabled ?? true,
        staleTime: 30_000,
        refetchInterval: 60_000,
    });
}

export function useDismissFeedItem() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (id: string) => id,
        onMutate: async (id) => {
            await qc.cancelQueries({ queryKey: queryKeys.dashboard.feed() });
            const previous = qc.getQueryData(queryKeys.dashboard.feed());
            qc.setQueryData(queryKeys.dashboard.feed(), (old: unknown) => {
                if (!Array.isArray(old)) return [];
                return old.filter((item) => {
                    if (typeof item !== 'object' || item == null || !('id' in item)) return false;
                    return (item as { id: string }).id !== id;
                });
            });
            return { previous };
        },
        onError: (_err, _id, context) => {
            if (context?.previous) {
                qc.setQueryData(queryKeys.dashboard.feed(), context.previous);
            }
        },
    });
}
