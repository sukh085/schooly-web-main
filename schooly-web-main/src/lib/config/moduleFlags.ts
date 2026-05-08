const parseBool = (value: string | undefined, defaultValue: boolean): boolean => {
    if (value == null) return defaultValue;
    return value.toLowerCase() === 'true';
};

export const moduleFlags = {
    dashboardApi: parseBool(import.meta.env.VITE_ENABLE_DASHBOARD_API as string | undefined, true),
    schoolsApi: parseBool(import.meta.env.VITE_ENABLE_SCHOOLS_API as string | undefined, true),
    classesApi: parseBool(import.meta.env.VITE_ENABLE_CLASSES_API as string | undefined, true),
    studentsApi: parseBool(import.meta.env.VITE_ENABLE_STUDENTS_API as string | undefined, true),
    staffApi: parseBool(import.meta.env.VITE_ENABLE_STAFF_API as string | undefined, true),
    feeInvoicesApi: parseBool(import.meta.env.VITE_ENABLE_FEE_INVOICES_API as string | undefined, true),
    paymentsApi: parseBool(import.meta.env.VITE_ENABLE_PAYMENTS_API as string | undefined, true),
    attendanceApi: parseBool(import.meta.env.VITE_ENABLE_ATTENDANCE_API as string | undefined, true),
} as const;

