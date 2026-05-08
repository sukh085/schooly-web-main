// Centralized query key factory — prevents typos, enables surgical invalidation
export const queryKeys = {
    // Dashboard
    dashboard: {
        all: ['dashboard'] as const,
        kpis: (schoolId: string) => ['dashboard', 'kpis', schoolId] as const,
        chart: (schoolId: string, year: number) => ['dashboard', 'chart', schoolId, year] as const,
        feed: () => ['dashboard', 'feed'] as const,
    },

    // Schools
    schools: {
        all: ['schools'] as const,
        detail: (id: string) => ['schools', id] as const,
    },

    // Classes
    classes: {
        all: (schoolId: string) => ['classes', schoolId] as const,
        detail: (id: string, schoolId: string) => ['classes', schoolId, id] as const,
    },

    // Students
    students: {
        all: (schoolId: string) => ['students', schoolId] as const,
        list: (schoolId: string, filters: Record<string, unknown>) => ['students', schoolId, 'list', filters] as const,
        detail: (id: string) => ['students', id] as const,
        stats: (schoolId: string) => ['students', schoolId, 'stats'] as const,
        search: (query: string) => ['students', 'search', query] as const,
    },

    // Staff
    staff: {
        all: (schoolId: string) => ['staff', schoolId] as const,
        list: (schoolId: string, filters: Record<string, unknown>) => ['staff', schoolId, 'list', filters] as const,
        detail: (id: string) => ['staff', id] as const,
        stats: (schoolId: string) => ['staff', schoolId, 'stats'] as const,
    },

    // Fee Invoices
    feeInvoices: {
        all: (schoolId: string) => ['fee-invoices', schoolId] as const,
        byStudent: (studentId: string) => ['fee-invoices', 'student', studentId] as const,
        detail: (id: string) => ['fee-invoices', id] as const,
        records: (schoolId: string, filters: Record<string, unknown>) => ['fee-records', schoolId, filters] as const,
        stats: (schoolId: string) => ['fee-records', schoolId, 'stats'] as const,
    },

    // Payments
    payments: {
        all: (schoolId: string) => ['payments', schoolId] as const,
        byInvoice: (invoiceId: string) => ['payments', 'invoice', invoiceId] as const,
    },

    // Attendance
    attendance: {
        all: (schoolId: string) => ['attendance', schoolId] as const,
        daily: (schoolId: string, date: string, classGroupId?: string) => ['attendance', schoolId, 'daily', date, classGroupId] as const,
        summaryToday: (schoolId: string) => ['attendance', schoolId, 'summary', 'today'] as const,
    },
} as const;
