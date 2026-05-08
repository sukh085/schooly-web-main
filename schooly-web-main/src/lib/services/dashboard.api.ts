import { apiClient } from '../api/client';
import type { RequestOptions } from '../api/types';
import {
    DashboardKpiSchema, ChartPointSchema, ActivityFeedItemSchema,
    type DashboardKpiDTO, type ChartPointDTO, type ActivityFeedItemDTO,
} from '../schemas/dashboard.schema';
import { z } from 'zod';

export const dashboardApi = {
    async getKpis(schoolId: string, opts?: RequestOptions): Promise<DashboardKpiDTO> {
        const result = await apiClient.get<DashboardKpiDTO>('/api/dashboard/kpis', {
            ...opts,
            params: { schoolId },
        });
        return DashboardKpiSchema.parse(result.data);
    },

    async getCollectionChart(schoolId: string, year: number, opts?: RequestOptions): Promise<ChartPointDTO[]> {
        const result = await apiClient.get<ChartPointDTO[]>('/api/dashboard/chart/collection-vs-expenses', {
            ...opts,
            params: { schoolId, year },
        });
        return z.array(ChartPointSchema).parse(result.data);
    },

    async getActivityFeed(size = 10, opts?: RequestOptions): Promise<ActivityFeedItemDTO[]> {
        const result = await apiClient.get<ActivityFeedItemDTO[]>('/api/dashboard/activity-feed', {
            ...opts,
            params: { size },
        });
        return z.array(ActivityFeedItemSchema).parse(result.data);
    },
};
