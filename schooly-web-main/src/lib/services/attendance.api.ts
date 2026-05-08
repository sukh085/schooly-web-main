import { apiClient } from '../api/client';
import type { RequestOptions } from '../api/types';
import {
    AttendanceRecordDTOSchema, AttendanceSummarySchema,
    type AttendanceRecordDTO, type AttendanceBulkRequest, type AttendanceSummaryDTO,
} from '../schemas/attendance.schema';
import { z } from 'zod';

export const attendanceApi = {
    async list(params: { schoolId: string; studentId?: string; classGroupId?: string; date?: string; page?: number; size?: number }, opts?: RequestOptions): Promise<AttendanceRecordDTO[]> {
        const result = await apiClient.get<AttendanceRecordDTO[]>('/api/attendance', { ...opts, params: { ...params } });
        return z.array(AttendanceRecordDTOSchema).parse(result.data);
    },

    async bulkMark(body: AttendanceBulkRequest, opts?: RequestOptions): Promise<void> {
        await apiClient.post('/api/attendance', body, opts);
    },

    async getSummaryToday(schoolId: string, opts?: RequestOptions): Promise<AttendanceSummaryDTO> {
        const result = await apiClient.get<AttendanceSummaryDTO>('/api/attendance/summary/today', { ...opts, params: { schoolId } });
        return AttendanceSummarySchema.parse(result.data);
    },
};
