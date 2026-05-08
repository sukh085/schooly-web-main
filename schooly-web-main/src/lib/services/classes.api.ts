import { apiClient } from '../api/client';
import type { RequestOptions, PaginationMeta } from '../api/types';
import { ClassDTOSchema, type ClassDTO } from '../schemas/classes.schema';
import { z } from 'zod';

export const classesApi = {
    async list(schoolId: string, opts?: RequestOptions): Promise<{ items: ClassDTO[]; pagination: PaginationMeta | null }> {
        const result = await apiClient.get<ClassDTO[]>('/api/classes', { ...opts, params: { schoolId } });
        return { items: z.array(ClassDTOSchema).parse(result.data), pagination: result.pagination };
    },

    async getById(id: string, schoolId: string, opts?: RequestOptions): Promise<ClassDTO> {
        const result = await apiClient.get<ClassDTO>(`/api/classes/${id}`, { ...opts, params: { schoolId } });
        return ClassDTOSchema.parse(result.data);
    },

    async create(body: Partial<ClassDTO>, opts?: RequestOptions): Promise<ClassDTO> {
        const result = await apiClient.post<ClassDTO>('/api/classes', body, opts);
        return ClassDTOSchema.parse(result.data);
    },

    async update(id: string, body: Partial<ClassDTO>, schoolId: string, opts?: RequestOptions): Promise<ClassDTO> {
        const result = await apiClient.put<ClassDTO>(`/api/classes/${id}`, body, { ...opts, params: { schoolId } });
        return ClassDTOSchema.parse(result.data);
    },

    async remove(id: string, schoolId: string, opts?: RequestOptions): Promise<void> {
        await apiClient.delete(`/api/classes/${id}`, { ...opts, params: { schoolId } });
    },
};
