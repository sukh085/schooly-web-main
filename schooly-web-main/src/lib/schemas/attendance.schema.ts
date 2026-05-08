import { z } from 'zod';

export const AttendanceStatusSchema = z.enum(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']);

export const AttendanceRecordDTOSchema = z.object({
    id: z.union([z.string(), z.number()]).transform(String),
    studentId: z.union([z.string(), z.number()]).transform(String),
    studentName: z.string().optional(),
    classGroupId: z.union([z.string(), z.number()]).transform(String).optional(),
    date: z.string(),
    status: AttendanceStatusSchema,
    markedBy: z.string().optional(),
    markedAt: z.string().optional(),
    remarks: z.string().optional(),
    schoolId: z.union([z.string(), z.number()]).transform(String).optional(),
});
export type AttendanceRecordDTO = z.infer<typeof AttendanceRecordDTOSchema>;

export const AttendanceSummarySchema = z.object({
    totalStudents: z.number(),
    present: z.number(),
    absent: z.number(),
    late: z.number().default(0),
    presentPercent: z.number(),
});
export type AttendanceSummaryDTO = z.infer<typeof AttendanceSummarySchema>;

export const AttendanceBulkRequestSchema = z.object({
    schoolId: z.number(),
    classGroupId: z.number(),
    date: z.string(),
    records: z.array(z.object({
        studentId: z.number(),
        status: AttendanceStatusSchema,
    })),
});
export type AttendanceBulkRequest = z.infer<typeof AttendanceBulkRequestSchema>;
