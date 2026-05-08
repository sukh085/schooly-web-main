import { describe, it, expect } from 'vitest';
import { mapStudentToViewModel } from '../../lib/mappers/student.mapper';
import { mapStaffToViewModel } from '../../lib/mappers/staff.mapper';
import { mapFeeInvoiceToViewModel } from '../../lib/mappers/fee.mapper';
import type { StudentDTO } from '../../lib/schemas/students.schema';
import type { StaffDTO } from '../../lib/schemas/staff.schema';
import type { FeeInvoiceDTO } from '../../lib/schemas/fees.schema';

describe('mapStudentToViewModel', () => {
    const base: StudentDTO = {
        id: '1', admissionNumber: 'AC-001', admissionNo: undefined, rollNumber: 'R1',
        firstName: 'Elena', lastName: 'Rodriguez', fullName: undefined,
        enrollmentStatus: 'ACTIVE', status: undefined,
        classGroupName: 'Grade 8-B', classGroupId: '2',
        guardianName: 'Marco', guardianPhone: '+1-000',
        documents: [],
    };

    it('derives fullName from firstName + lastName when fullName not set', () => {
        const vm = mapStudentToViewModel({ ...base, fullName: undefined });
        expect(vm.fullName).toBe('Elena Rodriguez');
    });

    it('uses fullName directly when provided', () => {
        const vm = mapStudentToViewModel({ ...base, fullName: 'Elena R.' });
        expect(vm.fullName).toBe('Elena R.');
    });

    it('maps ACTIVE status to tertiary variant', () => {
        expect(mapStudentToViewModel(base).statusVariant).toBe('tertiary');
    });

    it('maps admissionNumber from admissionNo when admissionNumber absent', () => {
        const vm = mapStudentToViewModel({ ...base, admissionNumber: undefined, admissionNo: 'AC-999' });
        expect(vm.admissionNumber).toBe('AC-999');
    });
});

describe('mapStaffToViewModel', () => {
    const base: StaffDTO = {
        id: '1', firstName: 'Alan', lastName: 'Turing', department: 'Math',
        designation: 'Teacher', status: 'ACTIVE', salary: 5000, subjectIds: [],
    };

    it('builds fullName from parts when not set', () => {
        expect(mapStaffToViewModel({ ...base, fullName: undefined }).fullName).toBe('Alan Turing');
    });

    it('maps ON_LEAVE status to secondary variant', () => {
        expect(mapStaffToViewModel({ ...base, status: 'ON_LEAVE' }).statusVariant).toBe('secondary');
    });
});

describe('mapFeeInvoiceToViewModel', () => {
    const base: FeeInvoiceDTO = {
        id: '1', studentId: '1', category: 'Tuition', amount: 2450, status: 'OVERDUE',
    };

    it('maps OVERDUE status to error variant', () => {
        expect(mapFeeInvoiceToViewModel(base).variant).toBe('error');
    });

    it('PAID invoices are not pre-selected', () => {
        expect(mapFeeInvoiceToViewModel({ ...base, status: 'PAID' }).selected).toBe(false);
    });

    it('PENDING invoices are pre-selected', () => {
        expect(mapFeeInvoiceToViewModel({ ...base, status: 'PENDING' }).selected).toBe(true);
    });
});
