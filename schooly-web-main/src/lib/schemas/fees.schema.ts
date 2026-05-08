import { z } from 'zod';

export const FeeItemStatusSchema = z.enum(['PENDING', 'PAID', 'OVERDUE', 'WAIVED']);
export const FeeTypeSchema = z.enum(['TUITION', 'LIBRARY', 'TRANSPORT', 'SPORTS', 'LAB', 'MISC']);

export const FeeInvoiceDTOSchema = z.object({
    id: z.union([z.string(), z.number()]).transform(String),
    studentId: z.union([z.string(), z.number()]).transform(String),
    studentName: z.string().optional(),
    category: z.string(),
    feeType: FeeTypeSchema.optional(),
    amount: z.number(),
    dueDate: z.string().optional(),
    status: FeeItemStatusSchema,
    termId: z.union([z.string(), z.number()]).transform(String).optional(),
    termName: z.string().optional(),
    schoolId: z.union([z.string(), z.number()]).transform(String).optional(),
});
export type FeeInvoiceDTO = z.infer<typeof FeeInvoiceDTOSchema>;

export const FeeInvoiceCreateRequestSchema = z.object({
    studentId: z.number(),
    schoolId: z.number(),
    category: z.string(),
    feeType: FeeTypeSchema,
    amount: z.number(),
    dueDate: z.string(),
    termId: z.number(),
});
export type FeeInvoiceCreateRequest = z.infer<typeof FeeInvoiceCreateRequestSchema>;

export const PaymentMethodSchema = z.enum(['CASH', 'CARD', 'TRANSFER', 'ONLINE']);

export const PaymentDTOSchema = z.object({
    id: z.union([z.string(), z.number()]).transform(String),
    invoiceNumber: z.string().optional(),
    studentId: z.union([z.string(), z.number()]).transform(String),
    feeItemIds: z.array(z.union([z.string(), z.number()]).transform(String)).optional().default([]),
    totalAmount: z.number(),
    paymentDate: z.string(),
    paymentMethod: PaymentMethodSchema,
    sendSmsReceipt: z.boolean().optional().default(false),
    status: z.enum(['DRAFT', 'COMPLETED', 'REFUNDED']).optional(),
    receiptUrl: z.string().optional(),
    schoolId: z.union([z.string(), z.number()]).transform(String).optional(),
});
export type PaymentDTO = z.infer<typeof PaymentDTOSchema>;

export const PaymentCreateRequestSchema = z.object({
    studentId: z.number(),
    schoolId: z.number(),
    invoiceId: z.number(),
    feeItemIds: z.array(z.number()),
    totalAmount: z.number(),
    paymentDate: z.string(),
    paymentMethod: PaymentMethodSchema,
    sendSmsReceipt: z.boolean(),
});
export type PaymentCreateRequest = z.infer<typeof PaymentCreateRequestSchema>;

// Fee Management — school-wide student records
export const StudentFeeRecordSchema = z.object({
    id: z.union([z.string(), z.number()]).transform(String),
    studentId: z.union([z.string(), z.number()]).transform(String),
    studentName: z.string(),
    admissionNumber: z.string().optional(),
    classGroupName: z.string().optional(),
    photoUrl: z.string().optional(),
    totalFees: z.number(),
    amountPaid: z.number(),
    balance: z.number(),
    lastPaymentDate: z.string().optional(),
    status: z.enum(['PAID', 'OVERDUE', 'PARTIAL', 'PENDING']),
});
export type StudentFeeRecordDTO = z.infer<typeof StudentFeeRecordSchema>;

export const FeeStatsSchema = z.object({
    totalExpected: z.number(),
    totalCollected: z.number(),
    partialAmount: z.number(),
    overdueBalance: z.number(),
    partialCount: z.number(),
});
export type FeeStatsDTO = z.infer<typeof FeeStatsSchema>;
