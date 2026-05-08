import { apiClient } from '../api/client';
import type { RequestOptions, PaginationMeta } from '../api/types';
import {
    FeeInvoiceDTOSchema, StudentFeeRecordSchema, FeeStatsSchema,
    type FeeInvoiceDTO, type FeeInvoiceCreateRequest, type StudentFeeRecordDTO, type FeeStatsDTO,
} from '../schemas/fees.schema';
import { z } from 'zod';

interface InvoiceListParams {
    schoolId: string;
    studentId?: string;
    status?: string;
    page?: number;
    size?: number;
}

export const feeInvoicesApi = {
    async list(params: InvoiceListParams, opts?: RequestOptions): Promise<{ items: FeeInvoiceDTO[]; pagination: PaginationMeta | null }> {
        const result = await apiClient.get<FeeInvoiceDTO[]>('/api/fee-invoices', { ...opts, params: { ...params } });
        return { items: z.array(FeeInvoiceDTOSchema).parse(result.data), pagination: result.pagination };
    },

    async getById(id: string, schoolId: string, opts?: RequestOptions): Promise<FeeInvoiceDTO> {
        const result = await apiClient.get<FeeInvoiceDTO>(`/api/fee-invoices/${id}`, { ...opts, params: { schoolId } });
        return FeeInvoiceDTOSchema.parse(result.data);
    },

    async create(body: FeeInvoiceCreateRequest, opts?: RequestOptions): Promise<FeeInvoiceDTO> {
        const result = await apiClient.post<FeeInvoiceDTO, FeeInvoiceCreateRequest>('/api/fee-invoices', body, opts);
        return FeeInvoiceDTOSchema.parse(result.data);
    },

    async update(id: string, body: Partial<FeeInvoiceCreateRequest>, schoolId: string, opts?: RequestOptions): Promise<FeeInvoiceDTO> {
        const result = await apiClient.put<FeeInvoiceDTO>(`/api/fee-invoices/${id}`, body, { ...opts, params: { schoolId } });
        return FeeInvoiceDTOSchema.parse(result.data);
    },

    async remove(id: string, schoolId: string, opts?: RequestOptions): Promise<void> {
        await apiClient.delete(`/api/fee-invoices/${id}`, { ...opts, params: { schoolId } });
    },

    // Fee Management — school-wide records view
    async getRecords(params: { schoolId: string; classGroupId?: string; search?: string; status?: string; page?: number; size?: number }, opts?: RequestOptions): Promise<{ items: StudentFeeRecordDTO[]; pagination: PaginationMeta | null }> {
        const result = await apiClient.get<StudentFeeRecordDTO[]>('/api/fees/records', { ...opts, params: { ...params } });
        return { items: z.array(StudentFeeRecordSchema).parse(result.data), pagination: result.pagination };
    },

    async getStats(schoolId: string, opts?: RequestOptions): Promise<FeeStatsDTO> {
        const result = await apiClient.get<FeeStatsDTO>('/api/fees/records/stats', { ...opts, params: { schoolId } });
        return FeeStatsSchema.parse(result.data);
    },

    async getNextInvoiceNumber(opts?: RequestOptions): Promise<string> {
        const result = await apiClient.get<{ invoiceNumber: string }>('/api/fees/next-invoice-number', opts);
        return result.data.invoiceNumber;
    },

    async emailReceipt(transactionId: string, opts?: RequestOptions): Promise<void> {
        await apiClient.post(`/api/fees/transactions/${transactionId}/email`, null, opts);
    },
};
