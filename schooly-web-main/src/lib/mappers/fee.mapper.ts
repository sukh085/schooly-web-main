import type { FeeInvoiceDTO, StudentFeeRecordDTO } from '../schemas/fees.schema';

export interface FeeItemViewModel {
    id: string;
    category: string;
    date: string;
    amount: number;
    status: string;
    variant: 'primary' | 'secondary' | 'tertiary' | 'error' | 'surface';
    selected: boolean;
}

export interface StudentFeeViewModel {
    id: string;
    studentId: string;
    studentName: string;
    admissionNumber: string;
    classGroupName: string;
    photoUrl: string;
    total: number;
    paid: number;
    balance: number;
    lastPayment: string;
    status: string;
    variant: 'tertiary' | 'error' | 'secondary' | 'surface';
}

const FEE_STATUS_VARIANT: Record<string, FeeItemViewModel['variant']> = {
    PENDING: 'surface',
    PAID: 'tertiary',
    OVERDUE: 'error',
    WAIVED: 'secondary',
};

const RECORD_STATUS_VARIANT: Record<string, StudentFeeViewModel['variant']> = {
    PAID: 'tertiary',
    OVERDUE: 'error',
    PARTIAL: 'secondary',
    PENDING: 'surface',
};

export function mapFeeInvoiceToViewModel(dto: FeeInvoiceDTO): FeeItemViewModel {
    const status = dto.status ?? 'PENDING';
    return {
        id: dto.id,
        category: dto.category,
        date: dto.dueDate ?? '',
        amount: dto.amount,
        status,
        variant: FEE_STATUS_VARIANT[status] ?? 'surface',
        selected: status !== 'PAID',
    };
}

export function mapFeeInvoicesToViewModels(dtos: FeeInvoiceDTO[]): FeeItemViewModel[] {
    return dtos.map(mapFeeInvoiceToViewModel);
}

export function mapStudentFeeRecord(dto: StudentFeeRecordDTO): StudentFeeViewModel {
    const status = dto.status ?? 'PENDING';
    return {
        id: dto.id,
        studentId: dto.studentId,
        studentName: dto.studentName,
        admissionNumber: dto.admissionNumber ?? '',
        classGroupName: dto.classGroupName ?? '',
        photoUrl: dto.photoUrl ?? '',
        total: dto.totalFees,
        paid: dto.amountPaid,
        balance: dto.balance,
        lastPayment: dto.lastPaymentDate ?? '',
        status,
        variant: RECORD_STATUS_VARIANT[status] ?? 'surface',
    };
}
