import { apiClient } from '../api/client';
import type { RequestOptions } from '../api/types';
import { SchoolDTOSchema, type SchoolDTO } from '../schemas/classes.schema';
import { z } from 'zod';

export const schoolsApi = {
    async list(opts?: RequestOptions): Promise<SchoolDTO[]> {
        const result = await apiClient.get<SchoolDTO[]>('/api/schools', opts);
        return z.array(SchoolDTOSchema).parse(result.data);
    },

    async getById(id: string, opts?: RequestOptions): Promise<SchoolDTO> {
        const result = await apiClient.get<SchoolDTO>(`/api/schools/${id}`, opts);
        return SchoolDTOSchema.parse(result.data);
    },

    async create(body: Partial<SchoolDTO>, opts?: RequestOptions): Promise<SchoolDTO> {
        const result = await apiClient.post<SchoolDTO>('/api/schools', body, opts);
        return SchoolDTOSchema.parse(result.data);
    },

    async update(id: string, body: Partial<SchoolDTO>, opts?: RequestOptions): Promise<SchoolDTO> {
        const result = await apiClient.put<SchoolDTO>(`/api/schools/${id}`, body, opts);
        return SchoolDTOSchema.parse(result.data);
    },

    async remove(id: string, opts?: RequestOptions): Promise<void> {
        await apiClient.delete(`/api/schools/${id}`, opts);
    },
};

