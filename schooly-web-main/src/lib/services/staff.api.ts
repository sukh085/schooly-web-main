import { apiClient } from '../api/client';
import type { RequestOptions, PaginationMeta } from '../api/types';
import {
    StaffDTOSchema, StaffStatsSchema,
    type StaffDTO, type StaffCreateRequest, type StaffStatsDTO,
} from '../schemas/staff.schema';
import { z } from 'zod';

interface StaffListParams {
    schoolId: string;
    department?: string;
    status?: string;
    search?: string;
    page?: number;
    size?: number;
}

export const staffApi = {
    async list(params: StaffListParams, opts?: RequestOptions): Promise<{ items: StaffDTO[]; pagination: PaginationMeta | null }> {
        const result = await apiClient.get<StaffDTO[]>('/api/staff', { ...opts, params: { ...params } });
        return { items: z.array(StaffDTOSchema).parse(result.data), pagination: result.pagination };
    },

    async getById(id: string, schoolId: string, opts?: RequestOptions): Promise<StaffDTO> {
        const result = await apiClient.get<StaffDTO>(`/api/staff/${id}`, { ...opts, params: { schoolId } });
        return StaffDTOSchema.parse(result.data);
    },

    async create(body: StaffCreateRequest, opts?: RequestOptions): Promise<StaffDTO> {
        const result = await apiClient.post<StaffDTO, StaffCreateRequest>('/api/staff', body, opts);
        return StaffDTOSchema.parse(result.data);
    },

    async update(id: string, body: Partial<StaffCreateRequest>, schoolId: string, opts?: RequestOptions): Promise<StaffDTO> {
        const result = await apiClient.put<StaffDTO, Partial<StaffCreateRequest>>(
            `/api/staff/${id}`, body, { ...opts, params: { schoolId } },
        );
        return StaffDTOSchema.parse(result.data);
    },

    async remove(id: string, schoolId: string, opts?: RequestOptions): Promise<void> {
        await apiClient.delete(`/api/staff/${id}`, { ...opts, params: { schoolId } });
    },

    async getStats(schoolId: string, opts?: RequestOptions): Promise<StaffStatsDTO> {
        const result = await apiClient.get<StaffStatsDTO>('/api/staff/stats', { ...opts, params: { schoolId } });
        return StaffStatsSchema.parse(result.data);
    },
};
