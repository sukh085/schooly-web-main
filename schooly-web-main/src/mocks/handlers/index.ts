import { http, HttpResponse } from 'msw';
import {
    mockDashboardKpis, mockChartData, mockActivityFeed,
    mockStudents, mockStaff, mockClasses, mockSchools,
    mockFeeInvoices, mockStudentFeeRecords, mockAttendance,
    successEnvelope, paginate, delay,
} from '../seed/data';

// ─── Dashboard ────────────────────────────────────────────────────────────────
const dashboardHandlers = [
    http.get('*/api/dashboard/kpis', async () => {
        await delay();
        return HttpResponse.json(successEnvelope(mockDashboardKpis));
    }),

    http.get('*/api/dashboard/chart/collection-vs-expenses', async () => {
        await delay(200);
        return HttpResponse.json(successEnvelope(mockChartData));
    }),

    http.get('*/api/dashboard/activity-feed', async () => {
        await delay(150);
        return HttpResponse.json(successEnvelope(mockActivityFeed));
    }),
];

// ─── Schools ──────────────────────────────────────────────────────────────────
const schoolHandlers = [
    http.get('*/api/schools', async () => {
        await delay();
        return HttpResponse.json(successEnvelope(mockSchools));
    }),

    http.get('*/api/schools/:id', async ({ params }) => {
        await delay();
        const school = mockSchools.find(s => s.id === params.id);
        if (!school) return HttpResponse.json({ status: 'error', data: null, message: 'School not found', pagination: null }, { status: 404 });
        return HttpResponse.json(successEnvelope(school));
    }),

    http.post('*/api/schools', async ({ request }) => {
        await delay();
        const body = await request.json() as Record<string, unknown>;
        const created = { id: String(Date.now()), ...body };
        return HttpResponse.json(successEnvelope(created), { status: 201 });
    }),

    http.put('*/api/schools/:id', async ({ params, request }) => {
        await delay();
        const body = await request.json() as Record<string, unknown>;
        const school = mockSchools.find(s => s.id === params.id);
        if (!school) return HttpResponse.json({ status: 'error', data: null, message: 'School not found', pagination: null }, { status: 404 });
        return HttpResponse.json(successEnvelope({ ...school, ...body }));
    }),

    http.delete('*/api/schools/:id', async () => {
        await delay();
        return HttpResponse.json(successEnvelope(null));
    }),
];

// ─── Classes ──────────────────────────────────────────────────────────────────
const classHandlers = [
    http.get('*/api/classes', async () => {
        await delay();
        return HttpResponse.json(successEnvelope(mockClasses));
    }),

    http.get('*/api/classes/:id', async ({ params }) => {
        await delay();
        const cls = mockClasses.find(c => c.id === params.id);
        if (!cls) return HttpResponse.json({ status: 'error', data: null, message: 'Class not found', pagination: null }, { status: 404 });
        return HttpResponse.json(successEnvelope(cls));
    }),

    http.post('*/api/classes', async ({ request }) => {
        await delay();
        const body = await request.json() as Record<string, unknown>;
        return HttpResponse.json(successEnvelope({ id: String(Date.now()), ...body }), { status: 201 });
    }),

    http.put('*/api/classes/:id', async ({ params, request }) => {
        await delay();
        const cls = mockClasses.find(c => c.id === params.id);
        const body = await request.json() as Record<string, unknown>;
        if (!cls) return HttpResponse.json({ status: 'error', data: null, message: 'Not found', pagination: null }, { status: 404 });
        return HttpResponse.json(successEnvelope({ ...cls, ...body }));
    }),

    http.delete('*/api/classes/:id', async () => {
        await delay();
        return HttpResponse.json(successEnvelope(null));
    }),
];

// ─── Students ─────────────────────────────────────────────────────────────────
const studentHandlers = [
    http.get('*/api/students', async ({ request }) => {
        await delay();
        const url = new URL(request.url);
        const search = url.searchParams.get('search')?.toLowerCase() ?? '';
        const page = Number(url.searchParams.get('page') ?? 0);
        const size = Number(url.searchParams.get('size') ?? 20);
        const filtered = search
            ? mockStudents.filter(s => s.fullName.toLowerCase().includes(search) || s.admissionNumber.includes(search))
            : mockStudents;
        const { data, pagination } = paginate(filtered, page, size);
        return HttpResponse.json(successEnvelope(data, pagination));
    }),

    http.get('*/api/students/stats', async () => {
        await delay(150);
        return HttpResponse.json(successEnvelope({ totalEnrolled: 1300, newThisMonth: 28, sessionCapacityPercent: 84, lastAdmissionName: 'Marcus Aurelius', lastAdmissionTime: new Date(Date.now() - 120000).toISOString() }));
    }),

    http.post('*/api/students/search', async ({ request }) => {
        await delay(200);
        const url = new URL(request.url);
        const query = url.searchParams.get('query')?.toLowerCase() ?? '';
        const matched = mockStudents.filter(s => s.fullName.toLowerCase().includes(query) || s.admissionNumber.includes(query));
        return HttpResponse.json(successEnvelope(matched));
    }),

    http.get('*/api/students/:id', async ({ params }) => {
        await delay();
        const student = mockStudents.find(s => s.id === params.id);
        if (!student) return HttpResponse.json({ status: 'error', data: null, message: 'Student not found', pagination: null }, { status: 404 });
        return HttpResponse.json(successEnvelope(student));
    }),

    http.post('*/api/students', async ({ request }) => {
        await delay(400);
        const body = await request.json() as Record<string, unknown>;
        return HttpResponse.json(successEnvelope({ id: String(Date.now()), ...body, enrollmentStatus: 'ACTIVE' }), { status: 201 });
    }),

    http.put('*/api/students/:id', async ({ params, request }) => {
        await delay(300);
        const student = mockStudents.find(s => s.id === params.id);
        const body = await request.json() as Record<string, unknown>;
        if (!student) return HttpResponse.json({ status: 'error', data: null, message: 'Not found', pagination: null }, { status: 404 });
        return HttpResponse.json(successEnvelope({ ...student, ...body }));
    }),

    http.delete('*/api/students/:id', async () => {
        await delay();
        return HttpResponse.json(successEnvelope(null));
    }),
];

// ─── Staff ────────────────────────────────────────────────────────────────────
const staffHandlers = [
    http.get('*/api/staff', async ({ request }) => {
        await delay();
        const url = new URL(request.url);
        const search = url.searchParams.get('search')?.toLowerCase() ?? '';
        const page = Number(url.searchParams.get('page') ?? 0);
        const size = Number(url.searchParams.get('size') ?? 20);
        const filtered = search ? mockStaff.filter(s => s.fullName.toLowerCase().includes(search)) : mockStaff;
        const { data, pagination } = paginate(filtered, page, size);
        return HttpResponse.json(successEnvelope(data, pagination));
    }),

    http.get('*/api/staff/stats', async () => {
        await delay(150);
        return HttpResponse.json(successEnvelope({ total: 45, present: 42, onLeave: 3, departments: 6 }));
    }),

    http.get('*/api/staff/:id', async ({ params }) => {
        await delay();
        const staff = mockStaff.find(s => s.id === params.id);
        if (!staff) return HttpResponse.json({ status: 'error', data: null, message: 'Staff not found', pagination: null }, { status: 404 });
        return HttpResponse.json(successEnvelope(staff));
    }),

    http.post('*/api/staff', async ({ request }) => {
        await delay(400);
        const body = await request.json() as Record<string, unknown>;
        return HttpResponse.json(successEnvelope({ id: String(Date.now()), ...body }), { status: 201 });
    }),

    http.put('*/api/staff/:id', async ({ params, request }) => {
        await delay();
        const staff = mockStaff.find(s => s.id === params.id);
        const body = await request.json() as Record<string, unknown>;
        if (!staff) return HttpResponse.json({ status: 'error', data: null, message: 'Not found', pagination: null }, { status: 404 });
        return HttpResponse.json(successEnvelope({ ...staff, ...body }));
    }),

    http.delete('*/api/staff/:id', async () => {
        await delay();
        return HttpResponse.json(successEnvelope(null));
    }),
];

// ─── Fee Invoices ─────────────────────────────────────────────────────────────
const feeInvoiceHandlers = [
    http.get('*/api/fee-invoices', async ({ request }) => {
        await delay();
        const url = new URL(request.url);
        const studentId = url.searchParams.get('studentId');
        const filtered = studentId ? mockFeeInvoices.filter(f => f.studentId === studentId) : mockFeeInvoices;
        return HttpResponse.json(successEnvelope(filtered));
    }),

    http.get('*/api/fee-invoices/:id', async ({ params }) => {
        await delay();
        const invoice = mockFeeInvoices.find(f => f.id === params.id);
        if (!invoice) return HttpResponse.json({ status: 'error', data: null, message: 'Invoice not found', pagination: null }, { status: 404 });
        return HttpResponse.json(successEnvelope(invoice));
    }),

    http.post('*/api/fee-invoices', async ({ request }) => {
        await delay(400);
        const body = await request.json() as Record<string, unknown>;
        return HttpResponse.json(successEnvelope({ id: String(Date.now()), ...body, status: 'PENDING' }), { status: 201 });
    }),

    http.put('*/api/fee-invoices/:id', async ({ params, request }) => {
        await delay();
        const inv = mockFeeInvoices.find(f => f.id === params.id);
        const body = await request.json() as Record<string, unknown>;
        if (!inv) return HttpResponse.json({ status: 'error', data: null, message: 'Not found', pagination: null }, { status: 404 });
        return HttpResponse.json(successEnvelope({ ...inv, ...body }));
    }),

    http.delete('*/api/fee-invoices/:id', async () => {
        await delay();
        return HttpResponse.json(successEnvelope(null));
    }),

    // Fee records (school-wide management view)
    http.get('*/api/fees/records', async ({ request }) => {
        await delay();
        const url = new URL(request.url);
        const page = Number(url.searchParams.get('page') ?? 0);
        const size = Number(url.searchParams.get('size') ?? 20);
        const { data, pagination } = paginate(mockStudentFeeRecords, page, size);
        return HttpResponse.json(successEnvelope(data, pagination));
    }),

    http.get('*/api/fees/records/stats', async () => {
        await delay(150);
        return HttpResponse.json(successEnvelope({ totalExpected: 245800, totalCollected: 182450.5, partialAmount: 24120, overdueBalance: 39229.5, partialCount: 48 }));
    }),

    http.get('*/api/fees/next-invoice-number', async () => {
        await delay(100);
        return HttpResponse.json(successEnvelope({ invoiceNumber: `INV-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000).padStart(5, '0')}` }));
    }),

    http.post('*/api/fees/transactions/:id/email', async () => {
        await delay(300);
        return HttpResponse.json(successEnvelope({ sent: true }));
    }),
];

// ─── Payments ─────────────────────────────────────────────────────────────────
const paymentHandlers = [
    http.get('*/api/payments', async () => {
        await delay();
        return HttpResponse.json(successEnvelope([]));
    }),

    http.post('*/api/payments', async ({ request }) => {
        await delay(500);
        const body = await request.json() as Record<string, unknown>;
        return HttpResponse.json(successEnvelope({
            id: String(Date.now()),
            invoiceNumber: `INV-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000).padStart(5, '0')}`,
            ...body,
            status: 'COMPLETED',
            paymentDate: new Date().toISOString().split('T')[0],
        }), { status: 201 });
    }),
];

// ─── Attendance ───────────────────────────────────────────────────────────────
const attendanceHandlers = [
    http.get('*/api/attendance', async () => {
        await delay();
        return HttpResponse.json(successEnvelope(mockAttendance));
    }),

    http.post('*/api/attendance', async () => {
        await delay(400);
        return HttpResponse.json(successEnvelope({ recorded: true }));
    }),

    http.get('*/api/attendance/summary/today', async () => {
        await delay(200);
        return HttpResponse.json(successEnvelope({ totalStudents: 1300, present: 1240, absent: 52, late: 8, presentPercent: 95.4 }));
    }),
];

// ─── Error simulation endpoints (for testing) ─────────────────────────────────
const errorSimulationHandlers = [
    http.get('*/api/mock/error/400', () => HttpResponse.json({ status: 'error', data: null, message: 'Validation failed', pagination: null }, { status: 400 })),
    http.get('*/api/mock/error/401', () => HttpResponse.json({ status: 'error', data: null, message: 'Unauthorized', pagination: null }, { status: 401 })),
    http.get('*/api/mock/error/403', () => HttpResponse.json({ status: 'error', data: null, message: 'Forbidden', pagination: null }, { status: 403 })),
    http.get('*/api/mock/error/404', () => HttpResponse.json({ status: 'error', data: null, message: 'Not found', pagination: null }, { status: 404 })),
    http.get('*/api/mock/error/409', () => HttpResponse.json({ status: 'error', data: null, message: 'Conflict', pagination: null }, { status: 409 })),
    http.get('*/api/mock/error/500', () => HttpResponse.json({ status: 'error', data: null, message: 'Internal server error', pagination: null }, { status: 500 })),
    http.get('*/api/mock/slow', async () => { await delay(5000); return HttpResponse.json(successEnvelope({ slow: true })); }),
];

export const handlers = [
    ...dashboardHandlers,
    ...schoolHandlers,
    ...classHandlers,
    ...studentHandlers,
    ...staffHandlers,
    ...feeInvoiceHandlers,
    ...paymentHandlers,
    ...attendanceHandlers,
    ...errorSimulationHandlers,
];
