import { apiClient } from '../api/client';
import type { RequestOptions, PaginationMeta } from '../api/types';
import { PaymentDTOSchema, type PaymentDTO, type PaymentCreateRequest } from '../schemas/fees.schema';
import { z } from 'zod';

export const paymentsApi = {
    async list(params: { schoolId: string; invoiceId?: string; page?: number; size?: number }, opts?: RequestOptions): Promise<{ items: PaymentDTO[]; pagination: PaginationMeta | null }> {
        const result = await apiClient.get<PaymentDTO[]>('/api/payments', { ...opts, params: { ...params } });
        return { items: z.array(PaymentDTOSchema).parse(result.data), pagination: result.pagination };
    },

    async create(body: PaymentCreateRequest, opts?: RequestOptions): Promise<PaymentDTO> {
        const result = await apiClient.post<PaymentDTO, PaymentCreateRequest>('/api/payments', body, opts);
        return PaymentDTOSchema.parse(result.data);
    },
};
