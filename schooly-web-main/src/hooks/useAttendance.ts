import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { attendanceApi } from '../lib/services/attendance.api';
import { queryKeys } from '../lib/queryKeys';
import type { AttendanceBulkRequest } from '../lib/schemas/attendance.schema';

const DEFAULT_SCHOOL_ID = '1';

interface AttendanceQueryOptions {
    enabled?: boolean;
}

export function useAttendance(
    schoolId = DEFAULT_SCHOOL_ID,
    date?: string,
    classGroupId?: string,
    options: AttendanceQueryOptions = {},
) {
    return useQuery({
        queryKey: queryKeys.attendance.daily(schoolId, date ?? '', classGroupId),
        queryFn: ({ signal }) => attendanceApi.list({ schoolId, date, classGroupId }, { signal }),
        enabled: options.enabled ?? true,
        staleTime: 60_000,
    });
}

export function useAttendanceSummaryToday(schoolId = DEFAULT_SCHOOL_ID, options: AttendanceQueryOptions = {}) {
    return useQuery({
        queryKey: queryKeys.attendance.summaryToday(schoolId),
        queryFn: ({ signal }) => attendanceApi.getSummaryToday(schoolId, { signal }),
        enabled: options.enabled ?? true,
        staleTime: 60_000,
        refetchInterval: 120_000, // Refresh every 2 min during school hours
    });
}

export function useBulkMarkAttendance() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body: AttendanceBulkRequest) => attendanceApi.bulkMark(body),
        onSuccess: (_d, vars) => {
            qc.invalidateQueries({ queryKey: queryKeys.attendance.daily(String(vars.schoolId), vars.date, String(vars.classGroupId)) });
            qc.invalidateQueries({ queryKey: queryKeys.attendance.summaryToday(String(vars.schoolId)) });
        },
    });
}
