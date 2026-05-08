import { apiClient } from '../api/client';
import type { RequestOptions, PaginationMeta } from '../api/types';
import {
    StudentDTOSchema, StudentStatsSchema,
    type StudentDTO, type StudentCreateRequest, type StudentStatsDTO,
} from '../schemas/students.schema';
import { z } from 'zod';

interface StudentListParams {
    schoolId: string;
    classId?: string;
    status?: string;
    search?: string;
    page?: number;
    size?: number;
}

export const studentsApi = {
    async list(params: StudentListParams, opts?: RequestOptions): Promise<{ items: StudentDTO[]; pagination: PaginationMeta | null }> {
        const result = await apiClient.get<StudentDTO[]>('/api/students', {
            ...opts,
            params: { ...params },
        });
        return {
            items: z.array(StudentDTOSchema).parse(result.data),
            pagination: result.pagination,
        };
    },

    async getById(id: string, schoolId: string, opts?: RequestOptions): Promise<StudentDTO> {
        const result = await apiClient.get<StudentDTO>(`/api/students/${id}`, {
            ...opts,
            params: { schoolId },
        });
        return StudentDTOSchema.parse(result.data);
    },

    async create(body: StudentCreateRequest, opts?: RequestOptions): Promise<StudentDTO> {
        const result = await apiClient.post<StudentDTO, StudentCreateRequest>('/api/students', body, opts);
        return StudentDTOSchema.parse(result.data);
    },

    async update(id: string, body: Partial<StudentCreateRequest>, schoolId: string, opts?: RequestOptions): Promise<StudentDTO> {
        const result = await apiClient.put<StudentDTO, Partial<StudentCreateRequest>>(
            `/api/students/${id}`, body, { ...opts, params: { schoolId } },
        );
        return StudentDTOSchema.parse(result.data);
    },

    async remove(id: string, schoolId: string, opts?: RequestOptions): Promise<void> {
        await apiClient.delete(`/api/students/${id}`, { ...opts, params: { schoolId } });
    },

    async search(query: string, opts?: RequestOptions): Promise<StudentDTO[]> {
        const result = await apiClient.post<StudentDTO[]>(
            '/api/students/search',
            null,
            { ...opts, params: { query } },
        );
        return z.array(StudentDTOSchema).parse(result.data);
    },

    async getStats(schoolId: string, opts?: RequestOptions): Promise<StudentStatsDTO> {
        const result = await apiClient.get<StudentStatsDTO>('/api/students/stats', {
            ...opts,
            params: { schoolId },
        });
        return StudentStatsSchema.parse(result.data);
    },
};
