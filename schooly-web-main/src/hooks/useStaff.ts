import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { staffApi } from '../lib/services/staff.api';
import { mapStaffListToViewModels, mapStaffToViewModel } from '../lib/mappers/staff.mapper';
import { queryKeys } from '../lib/queryKeys';
import type { StaffCreateRequest } from '../lib/schemas/staff.schema';

const DEFAULT_SCHOOL_ID = '1';

// Index signature makes type compatible with Record<string, unknown>
interface StaffFilters extends Record<string, unknown> {
    department?: string;
    status?: string;
    search?: string;
    page?: number;
    size?: number;
}

interface StaffQueryOptions {
    enabled?: boolean;
}

export function useStaff(schoolId = DEFAULT_SCHOOL_ID, filters: StaffFilters = {}, options: StaffQueryOptions = {}) {
    return useQuery({
        queryKey: queryKeys.staff.list(schoolId, filters),
        queryFn: async ({ signal }) => {
            const result = await staffApi.list({ schoolId, ...filters }, { signal });
            return { items: mapStaffListToViewModels(result.items), pagination: result.pagination };
        },
        enabled: options.enabled ?? true,
        staleTime: 120_000,
        placeholderData: prev => prev,
    });
}

export function useStaffStats(schoolId = DEFAULT_SCHOOL_ID, options: StaffQueryOptions = {}) {
    return useQuery({
        queryKey: queryKeys.staff.stats(schoolId),
        queryFn: ({ signal }) => staffApi.getStats(schoolId, { signal }),
        enabled: options.enabled ?? true,
        staleTime: 300_000,
    });
}

export function useCreateStaff() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body: StaffCreateRequest) => staffApi.create(body),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['staff'] }),
    });
}

export function useUpdateStaff(schoolId = DEFAULT_SCHOOL_ID) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, body }: { id: string; body: Partial<StaffCreateRequest> }) =>
            staffApi.update(id, body, schoolId),
        onSuccess: (updated) => {
            qc.setQueryData(queryKeys.staff.detail(updated.id), mapStaffToViewModel(updated));
            qc.invalidateQueries({ queryKey: queryKeys.staff.all(schoolId) });
        },
    });
}

export function useDeleteStaff(schoolId = DEFAULT_SCHOOL_ID) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => staffApi.remove(id, schoolId),
        onSuccess: (_d, id) => {
            qc.removeQueries({ queryKey: queryKeys.staff.detail(id) });
            qc.invalidateQueries({ queryKey: queryKeys.staff.all(schoolId) });
        },
    });
}
