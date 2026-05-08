import { describe, expect, it } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from '../../mocks/server';
import { attendanceApi } from '../../lib/services/attendance.api';
import { classesApi } from '../../lib/services/classes.api';
import { dashboardApi } from '../../lib/services/dashboard.api';
import { feeInvoicesApi } from '../../lib/services/feeInvoices.api';
import { paymentsApi } from '../../lib/services/payments.api';
import { schoolsApi } from '../../lib/services/schools.api';
import { staffApi } from '../../lib/services/staff.api';
import { studentsApi } from '../../lib/services/students.api';

describe('dashboardApi', () => {
    it('getKpis returns validated KPI data', async () => {
        const kpis = await dashboardApi.getKpis('1');
        expect(kpis.monthlyCollection).toBe(45000);
        expect(kpis.staffTotal).toBe(45);
        expect(kpis.studentPresent).toBe(1240);
    });

    it('getCollectionChart returns an array of chart points', async () => {
        const points = await dashboardApi.getCollectionChart('1', 2025);
        expect(Array.isArray(points)).toBe(true);
        expect(points[0]).toHaveProperty('month');
        expect(points[0]).toHaveProperty('collected');
    });
});

describe('studentsApi', () => {
    it('list returns paginated students', async () => {
        const result = await studentsApi.list({ schoolId: '1' });
        expect(result.items.length).toBeGreaterThan(0);
        expect(result.pagination).toBeTruthy();
    });

    it('search filters by query', async () => {
        const results = await studentsApi.search('Elena');
        expect(results.some(s => s.firstName === 'Elena')).toBe(true);
    });

    it('create returns new student', async () => {
        const result = await studentsApi.create({
            userId: 99,
            admissionNo: 'TEST-001',
            rollNumber: 'R99',
            status: 'ACTIVE',
            admissionDate: '2025-01-01',
            schoolId: 1,
            classId: 1,
            sectionId: 1,
            academicYearId: 1,
        });
        expect(result).toBeDefined();
    });
});

describe('studentsApi error handling', () => {
    it('throws ApiError with type=SERVER on 500', async () => {
        server.use(
            http.get('*/api/students', () =>
                HttpResponse.json(
                    { status: 'error', data: null, message: 'Internal error', pagination: null },
                    { status: 500 },
                ),
            ),
        );
        await expect(studentsApi.list({ schoolId: '1' })).rejects.toMatchObject({ type: 'SERVER' });
    });

    it('throws ApiError with type=AUTH on 401', async () => {
        server.use(
            http.get('*/api/students', () =>
                HttpResponse.json(
                    { status: 'error', data: null, message: 'Unauthorized', pagination: null },
                    { status: 401 },
                ),
            ),
        );
        await expect(studentsApi.list({ schoolId: '1' })).rejects.toMatchObject({ type: 'AUTH' });
    });
});

describe('module services', () => {
    it('schoolsApi list and detail', async () => {
        const schools = await schoolsApi.list();
        expect(schools.length).toBeGreaterThan(0);

        const detail = await schoolsApi.getById('1');
        expect(detail.id).toBe('1');
    });

    it('classesApi list', async () => {
        const classes = await classesApi.list('1');
        expect(classes.items.length).toBeGreaterThan(0);
    });

    it('staffApi list and stats', async () => {
        const list = await staffApi.list({ schoolId: '1' });
        const stats = await staffApi.getStats('1');

        expect(list.items.length).toBeGreaterThan(0);
        expect(stats.total).toBeGreaterThan(0);
    });

    it('feeInvoicesApi list and paymentsApi create', async () => {
        const invoices = await feeInvoicesApi.list({ schoolId: '1', studentId: '1' });
        const payment = await paymentsApi.create({
            studentId: 1,
            schoolId: 1,
            invoiceId: 1,
            feeItemIds: [1, 2],
            totalAmount: 2570,
            paymentDate: '2026-03-29',
            paymentMethod: 'CASH',
            sendSmsReceipt: true,
        });

        expect(invoices.items.length).toBeGreaterThan(0);
        expect(payment.id).toBeTruthy();
    });

    it('attendanceApi list and bulkMark', async () => {
        const rows = await attendanceApi.list({ schoolId: '1' });
        expect(rows.length).toBeGreaterThan(0);

        await expect(attendanceApi.bulkMark({
            schoolId: 1,
            classGroupId: 2,
            date: '2026-03-29',
            records: [{ studentId: 1, status: 'PRESENT' }],
        })).resolves.toBeUndefined();
    });
});

describe('contract snapshots', () => {
    it('dashboard KPI response contract', async () => {
        const response = await dashboardApi.getKpis('1');
        expect(response).toMatchSnapshot();
    });

    it('student list item contract', async () => {
        const response = await studentsApi.list({ schoolId: '1', page: 0, size: 1 });
        expect(response.items[0]).toMatchSnapshot();
    });
});

