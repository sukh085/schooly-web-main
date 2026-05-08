import { z } from 'zod';

export const StudentStatusSchema = z.enum(['ACTIVE', 'INACTIVE', 'TRANSFERRED', 'GRADUATED']);

export const StudentDocumentSchema = z.object({
    id: z.string(),
    type: z.enum(['IDENTITY_PROOF', 'BIRTH_CERTIFICATE', 'TC']),
    fileUrl: z.string().url().optional(),
});

export const StudentDTOSchema = z.object({
    id: z.union([z.string(), z.number()]).transform(String),
    admissionNumber: z.string().optional(),
    admissionNo: z.string().optional(),          // backend alias
    rollNumber: z.string().optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    fullName: z.string().optional(),
    dateOfBirth: z.string().optional(),
    gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
    photoUrl: z.string().optional(),
    classGroupId: z.union([z.string(), z.number()]).transform(String).optional(),
    classId: z.union([z.string(), z.number()]).transform(String).optional(),
    classGroupName: z.string().optional(),
    sectionId: z.union([z.string(), z.number()]).transform(String).optional(),
    guardianName: z.string().optional(),
    guardianPhone: z.string().optional(),
    guardianEmail: z.string().optional(),
    enrollmentStatus: StudentStatusSchema.optional(),
    status: StudentStatusSchema.optional(),
    admissionDate: z.string().optional(),
    schoolId: z.union([z.string(), z.number()]).transform(String).optional(),
    academicYearId: z.union([z.string(), z.number()]).transform(String).optional(),
    userId: z.union([z.string(), z.number()]).transform(String).optional(),
    documents: z.array(StudentDocumentSchema).optional().default([]),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
});
export type StudentDTO = z.infer<typeof StudentDTOSchema>;

export const StudentCreateRequestSchema = z.object({
    userId: z.number(),
    admissionNo: z.string(),
    rollNumber: z.string(),
    status: StudentStatusSchema,
    admissionDate: z.string(),
    schoolId: z.number(),
    classId: z.number(),
    sectionId: z.number(),
    academicYearId: z.number(),
});
export type StudentCreateRequest = z.infer<typeof StudentCreateRequestSchema>;

export const StudentStatsSchema = z.object({
    totalEnrolled: z.number(),
    newThisMonth: z.number(),
    sessionCapacityPercent: z.number(),
    lastAdmissionName: z.string().optional(),
    lastAdmissionTime: z.string().optional(),
});
export type StudentStatsDTO = z.infer<typeof StudentStatsSchema>;
