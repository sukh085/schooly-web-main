import { z } from 'zod';

export const ClassDTOSchema = z.object({
    id: z.union([z.string(), z.number()]).transform(String),
    name: z.string(),
    level: z.enum(['HIGH_SCHOOL', 'MIDDLE_SCHOOL', 'PRIMARY']).optional(),
    section: z.string().optional(),
    grade: z.number().optional(),
    totalSubjects: z.number().default(0),
    totalStudents: z.number().default(0),
    schoolId: z.union([z.string(), z.number()]).transform(String).optional(),
    academicYearId: z.union([z.string(), z.number()]).transform(String).optional(),
});
export type ClassDTO = z.infer<typeof ClassDTOSchema>;

export const SchoolDTOSchema = z.object({
    id: z.union([z.string(), z.number()]).transform(String),
    name: z.string(),
    address: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().optional(),
    logoUrl: z.string().optional(),
    academicYear: z.string().optional(),
});
export type SchoolDTO = z.infer<typeof SchoolDTOSchema>;
