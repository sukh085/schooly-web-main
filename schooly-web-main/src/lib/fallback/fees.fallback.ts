import type { FeeItemViewModel, StudentFeeViewModel } from '../mappers/fee.mapper';

export const fallbackFeeCollectionItems: FeeItemViewModel[] = [
    { id: '1', category: 'Annual Tuition Fee', date: 'Oct 15, 2023', amount: 2450, status: 'OVERDUE', variant: 'error', selected: true },
    { id: '2', category: 'Library Membership', date: 'Nov 01, 2023', amount: 120, status: 'PENDING', variant: 'surface', selected: true },
    { id: '3', category: 'Transport (Quarterly)', date: 'Nov 15, 2023', amount: 450, status: 'PENDING', variant: 'surface', selected: false },
    { id: '4', category: 'Sports & Gym Fee', date: 'Oct 01, 2023', amount: 85, status: 'PAID', variant: 'tertiary', selected: false },
];

export const fallbackFeeRecords: StudentFeeViewModel[] = [
    {
        id: '1',
        studentId: '1',
        studentName: 'Adrian Carter',
        admissionNumber: '#ST8829',
        classGroupName: '10-A',
        photoUrl: 'https://i.pravatar.cc/150?img=10',
        total: 4200,
        paid: 4200,
        balance: 0,
        lastPayment: 'Nov 12, 2023',
        status: 'PAID',
        variant: 'tertiary',
    },
    {
        id: '2',
        studentId: '2',
        studentName: 'Maya Roser',
        admissionNumber: '#ST9012',
        classGroupName: '11-B',
        photoUrl: 'https://i.pravatar.cc/150?img=20',
        total: 4200,
        paid: 1500,
        balance: 2700,
        lastPayment: 'Sep 04, 2023',
        status: 'OVERDUE',
        variant: 'error',
    },
    {
        id: '3',
        studentId: '3',
        studentName: 'Lucas Finch',
        admissionNumber: '#ST8772',
        classGroupName: '10-A',
        photoUrl: 'https://i.pravatar.cc/150?img=52',
        total: 4200,
        paid: 3000,
        balance: 1200,
        lastPayment: 'Jan 10, 2024',
        status: 'PARTIAL',
        variant: 'secondary',
    },
    {
        id: '4',
        studentId: '4',
        studentName: 'Elena Vance',
        admissionNumber: '#ST8122',
        classGroupName: '12-C',
        photoUrl: 'https://i.pravatar.cc/150?img=46',
        total: 4200,
        paid: 4200,
        balance: 0,
        lastPayment: 'Feb 22, 2024',
        status: 'PAID',
        variant: 'tertiary',
    },
];

export const fallbackFeeStats = {
    totalExpected: 245800,
    totalCollected: 182450.5,
    partialAmount: 24120,
    overdueBalance: 39229.5,
    partialCount: 48,
};

