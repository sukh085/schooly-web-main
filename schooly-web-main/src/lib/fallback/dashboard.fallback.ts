import type { ActivityFeedItemDTO, ChartPointDTO, DashboardKpiDTO } from '../schemas/dashboard.schema';

export const fallbackDashboardKpis: DashboardKpiDTO = {
    monthlyCollection: 45000,
    monthlyExpense: 12500,
    projectedExpense: 11800,
    newAdmissions: 28,
    staffPresent: 42,
    staffTotal: 45,
    studentPresent: 1240,
    studentTotal: 1300,
    collectionTrend: '+12%',
};

export const fallbackDashboardChart: ChartPointDTO[] = [
    { month: 'JAN', collected: 24000, expense: 8000 },
    { month: 'FEB', collected: 32000, expense: 12000 },
    { month: 'MAR', collected: 40000, expense: 10000 },
    { month: 'APR', collected: 48000, expense: 16000 },
    { month: 'MAY', collected: 36000, expense: 14000 },
    { month: 'JUN', collected: 44000, expense: 12000 },
];

export const fallbackDashboardFeed: ActivityFeedItemDTO[] = [
    {
        id: 'act-1',
        type: 'ADMISSION',
        title: 'New Admission',
        description: 'Leo Maxwell (Grade 8-B) was added.',
        timestamp: new Date(Date.now() - 120000).toISOString(),
        severity: 'INFO',
    },
    {
        id: 'act-2',
        type: 'PAYMENT',
        title: 'Fee Payment Received',
        description: 'Sarah Connor paid $1,200.',
        timestamp: new Date(Date.now() - 900000).toISOString(),
        severity: 'INFO',
    },
    {
        id: 'act-3',
        type: 'ALERT',
        title: 'Inventory Alert',
        description: 'Stationery stock is below critical.',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        severity: 'WARNING',
    },
    {
        id: 'act-4',
        type: 'ATTENDANCE_SYNC',
        title: 'Attendance Synced',
        description: 'Grade 12 logs synchronized.',
        timestamp: new Date(Date.now() - 10800000).toISOString(),
        severity: 'INFO',
    },
];

