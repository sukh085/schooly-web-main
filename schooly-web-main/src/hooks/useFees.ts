import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { feeInvoicesApi } from '../lib/services/feeInvoices.api';
import { paymentsApi } from '../lib/services/payments.api';
import { mapFeeInvoicesToViewModels, mapStudentFeeRecord } from '../lib/mappers/fee.mapper';
import { queryKeys } from '../lib/queryKeys';
import type { FeeInvoiceCreateRequest, PaymentCreateRequest } from '../lib/schemas/fees.schema';

const DEFAULT_SCHOOL_ID = '1';

interface FeeQueryOptions {
    enabled?: boolean;
}

export function useFeeInvoicesByStudent(studentId: string, schoolId = DEFAULT_SCHOOL_ID, options: FeeQueryOptions = {}) {
    return useQuery({
        queryKey: queryKeys.feeInvoices.byStudent(studentId),
        queryFn: async ({ signal }) => {
            const result = await feeInvoicesApi.list({ schoolId, studentId }, { signal });
            return mapFeeInvoicesToViewModels(result.items);
        },
        enabled: Boolean(studentId) && (options.enabled ?? true),
        staleTime: 60_000,
    });
}

export function useFeeRecords(
    schoolId = DEFAULT_SCHOOL_ID,
    filters: { classGroupId?: string; search?: string; status?: string; page?: number; size?: number } = {},
    options: FeeQueryOptions = {},
) {
    return useQuery({
        queryKey: queryKeys.feeInvoices.records(schoolId, filters),
        queryFn: async ({ signal }) => {
            const result = await feeInvoicesApi.getRecords({ schoolId, ...filters }, { signal });
            return { items: result.items.map(mapStudentFeeRecord), pagination: result.pagination };
        },
        enabled: options.enabled ?? true,
        staleTime: 120_000,
        placeholderData: prev => prev,
    });
}

export function useFeeStats(schoolId = DEFAULT_SCHOOL_ID, options: FeeQueryOptions = {}) {
    return useQuery({
        queryKey: queryKeys.feeInvoices.stats(schoolId),
        queryFn: ({ signal }) => feeInvoicesApi.getStats(schoolId, { signal }),
        enabled: options.enabled ?? true,
        staleTime: 300_000,
    });
}

export function useCreateFeeInvoice() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body: FeeInvoiceCreateRequest) => feeInvoicesApi.create(body),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['fee-invoices'] }),
    });
}

export function useCreatePayment() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body: PaymentCreateRequest) => paymentsApi.create(body),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['fee-invoices'] });
            qc.invalidateQueries({ queryKey: ['payments'] });
        },
    });
}
