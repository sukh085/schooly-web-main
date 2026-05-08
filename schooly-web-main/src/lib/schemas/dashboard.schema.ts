import { z } from 'zod';

// ─── Dashboard KPIs ──────────────────────────────────────────────────────────

export const DashboardKpiSchema = z.object({
    monthlyCollection: z.number(),
    monthlyExpense: z.number(),
    projectedExpense: z.number().optional(),
    newAdmissions: z.number(),
    staffPresent: z.number(),
    staffTotal: z.number(),
    studentPresent: z.number(),
    studentTotal: z.number(),
    collectionTrend: z.string().optional(),
});
export type DashboardKpiDTO = z.infer<typeof DashboardKpiSchema>;

// ─── Chart ────────────────────────────────────────────────────────────────────

export const ChartPointSchema = z.object({
    month: z.string(),
    collected: z.number(),
    expense: z.number(),
});
export type ChartPointDTO = z.infer<typeof ChartPointSchema>;

// ─── Activity Feed ────────────────────────────────────────────────────────────

export const ActivityTypeSchema = z.enum([
    'ADMISSION', 'PAYMENT', 'ALERT', 'ATTENDANCE_SYNC', 'INVENTORY',
]);

export const ActivityFeedItemSchema = z.object({
    id: z.string(),
    type: ActivityTypeSchema,
    title: z.string(),
    description: z.string(),
    timestamp: z.string(),
    severity: z.enum(['INFO', 'WARNING', 'ERROR']).default('INFO'),
});
export type ActivityFeedItemDTO = z.infer<typeof ActivityFeedItemSchema>;
