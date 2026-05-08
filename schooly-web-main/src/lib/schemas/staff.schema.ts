import { z } from 'zod';

export const StaffStatusSchema = z.enum(['ACTIVE', 'INACTIVE', 'ON_LEAVE']);

export const StaffDTOSchema = z.object({
    id: z.union([z.string(), z.number()]).transform(String),
    employeeId: z.string().optional(),
    userId: z.union([z.string(), z.number()]).transform(String).optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    fullName: z.string().optional(),
    department: z.string().optional(),
    departmentId: z.union([z.string(), z.number()]).transform(String).optional(),
    designation: z.string().optional(),
    designationId: z.union([z.string(), z.number()]).transform(String).optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    photoUrl: z.string().optional(),
    joiningDate: z.string().optional(),
    status: StaffStatusSchema.optional(),
    salary: z.number().optional(),
    schoolId: z.union([z.string(), z.number()]).transform(String).optional(),
    subjectIds: z.array(z.string()).optional().default([]),
});
export type StaffDTO = z.infer<typeof StaffDTOSchema>;

export const StaffCreateRequestSchema = z.object({
    userId: z.number(),
    schoolId: z.number(),
    departmentId: z.number(),
    designationId: z.number(),
    joiningDate: z.string(),
    salary: z.number(),
    status: StaffStatusSchema,
});
export type StaffCreateRequest = z.infer<typeof StaffCreateRequestSchema>;

export const StaffStatsSchema = z.object({
    total: z.number(),
    present: z.number(),
    onLeave: z.number(),
    departments: z.number().optional(),
});
export type StaffStatsDTO = z.infer<typeof StaffStatsSchema>;
