import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { studentsApi } from '../lib/services/students.api';
import { mapStudentsToViewModels, mapStudentToViewModel } from '../lib/mappers/student.mapper';
import { queryKeys } from '../lib/queryKeys';
import type { StudentCreateRequest } from '../lib/schemas/students.schema';

const DEFAULT_SCHOOL_ID = '1';

// Using index signature so the object is compatible with Record<string, unknown>
interface StudentFilters extends Record<string, unknown> {
    classId?: string;
    status?: string;
    search?: string;
    page?: number;
    size?: number;
}

export function useStudents(schoolId = DEFAULT_SCHOOL_ID, filters: StudentFilters = {}) {
    return useQuery({
        queryKey: queryKeys.students.list(schoolId, filters),
        queryFn: async ({ signal }) => {
            const result = await studentsApi.list({ schoolId, ...filters }, { signal });
            return {
                items: mapStudentsToViewModels(result.items),
                pagination: result.pagination,
            };
        },
        staleTime: 120_000,
        placeholderData: prev => prev,  // Keep previous data while fetching (no flicker)
    });
}

export function useStudent(id: string, schoolId = DEFAULT_SCHOOL_ID) {
    return useQuery({
        queryKey: queryKeys.students.detail(id),
        queryFn: async ({ signal }) => {
            const dto = await studentsApi.getById(id, schoolId, { signal });
            return mapStudentToViewModel(dto);
        },
        enabled: Boolean(id),
        staleTime: 120_000,
    });
}

export function useStudentStats(schoolId = DEFAULT_SCHOOL_ID) {
    return useQuery({
        queryKey: queryKeys.students.stats(schoolId),
        queryFn: ({ signal }) => studentsApi.getStats(schoolId, { signal }),
        staleTime: 300_000,
    });
}

/** Debounced student search — cancels in-flight on rapid changes */
export function useStudentSearch(query: string, schoolId = DEFAULT_SCHOOL_ID) {
    return useQuery({
        queryKey: queryKeys.students.search(query),
        queryFn: async ({ signal }) => {
            const results = await studentsApi.search(query, { signal });
            return mapStudentsToViewModels(results);
        },
        enabled: query.trim().length >= 2, // Only search when meaningful
        staleTime: 60_000,
        meta: { schoolId },               // carry schoolId as meta for future use
    });
}

export function useCreateStudent() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body: StudentCreateRequest) => studentsApi.create(body),
        onSuccess: () => {
            // Invalidate all student lists + stats
            qc.invalidateQueries({ queryKey: ['students'] });
        },
    });
}

export function useUpdateStudent(schoolId = DEFAULT_SCHOOL_ID) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, body }: { id: string; body: Partial<StudentCreateRequest> }) =>
            studentsApi.update(id, body, schoolId),
        onSuccess: (updated) => {
            // Surgically update the detail cache
            qc.setQueryData(queryKeys.students.detail(updated.id), mapStudentToViewModel(updated));
            // Invalidate list (will refetch in background)
            qc.invalidateQueries({ queryKey: queryKeys.students.all(schoolId) });
        },
    });
}

export function useDeleteStudent(schoolId = DEFAULT_SCHOOL_ID) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => studentsApi.remove(id, schoolId),
        onSuccess: (_data, id) => {
            qc.removeQueries({ queryKey: queryKeys.students.detail(id) });
            qc.invalidateQueries({ queryKey: queryKeys.students.all(schoolId) });
        },
    });
}
