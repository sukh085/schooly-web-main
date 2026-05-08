// Realistic seed data powering all MSW mock handlers

export const SCHOOL_ID = '1';

export const mockSchools = [
    { id: '1', name: 'Academic Curator Main Campus', address: '123 Scholar Lane', phone: '+1-555-000-0001', email: 'admin@academiccurator.edu', academicYear: '2024-25' },
];

export const mockClasses = [
    { id: '1', name: 'Grade 6-A', level: 'MIDDLE_SCHOOL', section: 'A', grade: 6, totalStudents: 30, totalSubjects: 8, schoolId: '1' },
    { id: '2', name: 'Grade 8-B', level: 'MIDDLE_SCHOOL', section: 'B', grade: 8, totalStudents: 32, totalSubjects: 9, schoolId: '1' },
    { id: '3', name: 'Grade 10-A', level: 'HIGH_SCHOOL', section: 'A', grade: 10, totalStudents: 35, totalSubjects: 10, schoolId: '1' },
    { id: '4', name: 'Grade 11-B', level: 'HIGH_SCHOOL', section: 'B', grade: 11, totalStudents: 28, totalSubjects: 10, schoolId: '1' },
    { id: '5', name: 'Grade 12-C', level: 'HIGH_SCHOOL', section: 'C', grade: 12, totalStudents: 25, totalSubjects: 10, schoolId: '1' },
];

export const mockStudents = [
    { id: '1', admissionNumber: 'AC-2023-458', admissionNo: 'AC-2023-458', rollNumber: 'R001', firstName: 'Elena', lastName: 'Rodriguez', fullName: 'Elena Rodriguez', dateOfBirth: '2010-05-14', gender: 'FEMALE', photoUrl: 'https://i.pravatar.cc/150?img=47', classGroupId: '2', classGroupName: 'Grade 8-B', guardianName: 'Marco Rodriguez', guardianPhone: '+1-442-998-0000', guardianEmail: 'marco@example.com', enrollmentStatus: 'ACTIVE', admissionDate: '2023-07-15', schoolId: '1', documents: [] },
    { id: '2', admissionNumber: 'AC-2023-112', admissionNo: 'AC-2023-112', rollNumber: 'R002', firstName: 'Liam', lastName: 'Wilson', fullName: 'Liam Wilson', dateOfBirth: '2008-11-22', gender: 'MALE', photoUrl: 'https://i.pravatar.cc/150?img=12', classGroupId: '3', classGroupName: 'Grade 10-A', guardianName: 'James Wilson', guardianPhone: '+1-555-100-0002', guardianEmail: 'james@example.com', enrollmentStatus: 'ACTIVE', admissionDate: '2023-07-15', schoolId: '1', documents: [] },
    { id: '3', admissionNumber: 'AC-2023-895', admissionNo: 'AC-2023-895', rollNumber: 'R003', firstName: 'Sophia', lastName: 'Chen', fullName: 'Sophia Chen', dateOfBirth: '2012-03-08', gender: 'FEMALE', photoUrl: 'https://i.pravatar.cc/150?img=31', classGroupId: '1', classGroupName: 'Grade 6-A', guardianName: 'Amy Chen', guardianPhone: '+1-555-200-0003', guardianEmail: 'amy@example.com', enrollmentStatus: 'ACTIVE', admissionDate: '2023-07-15', schoolId: '1', documents: [] },
    { id: '4', admissionNumber: 'AC-2024-001', admissionNo: 'AC-2024-001', rollNumber: 'R004', firstName: 'Marcus', lastName: 'Aurelius', fullName: 'Marcus Aurelius', dateOfBirth: '2009-07-21', gender: 'MALE', photoUrl: 'https://i.pravatar.cc/150?img=56', classGroupId: '4', classGroupName: 'Grade 11-B', guardianName: 'Leo Aurelius', guardianPhone: '+1-555-300-0004', guardianEmail: 'leo@example.com', enrollmentStatus: 'ACTIVE', admissionDate: '2024-01-10', schoolId: '1', documents: [] },
    { id: '5', admissionNumber: 'AC-2022-789', admissionNo: 'AC-2022-789', rollNumber: 'R005', firstName: 'Aria', lastName: 'Patel', fullName: 'Aria Patel', dateOfBirth: '2007-09-15', gender: 'FEMALE', photoUrl: 'https://i.pravatar.cc/150?img=44', classGroupId: '5', classGroupName: 'Grade 12-C', guardianName: 'Ravi Patel', guardianPhone: '+91-99990-00000', guardianEmail: 'ravi@example.com', enrollmentStatus: 'ACTIVE', admissionDate: '2022-07-15', schoolId: '1', documents: [] },
];

export const mockStaff = [
    { id: '1', employeeId: 'EMP-001', firstName: 'Alan', lastName: 'Turing', fullName: 'Prof. Alan Turing', department: 'Mathematics', designation: 'Senior Teacher', email: 'alan@school.com', phone: '+1-555-010-0001', photoUrl: 'https://i.pravatar.cc/150?img=60', joiningDate: '2020-07-01', status: 'ACTIVE', salary: 5000, schoolId: '1' },
    { id: '2', employeeId: 'EMP-002', firstName: 'Marie', lastName: 'Curie', fullName: 'Dr. Marie Curie', department: 'Sciences', designation: 'HOD Sciences', email: 'marie@school.com', phone: '+1-555-010-0002', photoUrl: 'https://i.pravatar.cc/150?img=25', joiningDate: '2019-07-01', status: 'ACTIVE', salary: 6500, schoolId: '1' },
    { id: '3', employeeId: 'EMP-003', firstName: 'Maya', lastName: 'Angelou', fullName: 'Ms. Maya Angelou', department: 'Humanities', designation: 'Teacher', email: 'maya@school.com', phone: '+1-555-010-0003', photoUrl: 'https://i.pravatar.cc/150?img=35', joiningDate: '2021-07-01', status: 'ACTIVE', salary: 4500, schoolId: '1' },
    { id: '4', employeeId: 'EMP-004', firstName: 'Chinua', lastName: 'Achebe', fullName: 'Dr. Chinua Achebe', department: 'Literature', designation: 'Teacher', email: 'chinua@school.com', phone: '+1-555-010-0004', photoUrl: 'https://i.pravatar.cc/150?img=68', joiningDate: '2022-01-01', status: 'ON_LEAVE', salary: 4800, schoolId: '1' },
];

export const mockFeeInvoices = [
    { id: '1', studentId: '1', category: 'Annual Tuition Fee', feeType: 'TUITION', amount: 2450.00, dueDate: '2023-10-15', status: 'OVERDUE', schoolId: '1' },
    { id: '2', studentId: '1', category: 'Library Membership', feeType: 'LIBRARY', amount: 120.00, dueDate: '2023-11-01', status: 'PENDING', schoolId: '1' },
    { id: '3', studentId: '1', category: 'Transport (Quarterly)', feeType: 'TRANSPORT', amount: 450.00, dueDate: '2023-11-15', status: 'PENDING', schoolId: '1' },
    { id: '4', studentId: '1', category: 'Sports & Gym Fee', feeType: 'SPORTS', amount: 85.00, dueDate: '2023-10-01', status: 'PAID', schoolId: '1' },
];

export const mockStudentFeeRecords = [
    { id: '1', studentId: '1', studentName: 'Adrian Carter', admissionNumber: '#ST8829', classGroupName: '10-A', photoUrl: 'https://i.pravatar.cc/150?img=10', totalFees: 4200.00, amountPaid: 4200.00, balance: 0.00, lastPaymentDate: '2023-11-12', status: 'PAID' },
    { id: '2', studentId: '2', studentName: 'Maya Roser', admissionNumber: '#ST9012', classGroupName: '11-B', photoUrl: 'https://i.pravatar.cc/150?img=20', totalFees: 4200.00, amountPaid: 1500.00, balance: 2700.00, lastPaymentDate: '2023-09-04', status: 'OVERDUE' },
    { id: '3', studentId: '3', studentName: 'Lucas Finch', admissionNumber: '#ST8772', classGroupName: '10-A', photoUrl: 'https://i.pravatar.cc/150?img=52', totalFees: 4200.00, amountPaid: 3000.00, balance: 1200.00, lastPaymentDate: '2024-01-10', status: 'PARTIAL' },
    { id: '4', studentId: '4', studentName: 'Elena Vance', admissionNumber: '#ST8122', classGroupName: '12-C', photoUrl: 'https://i.pravatar.cc/150?img=46', totalFees: 4200.00, amountPaid: 4200.00, balance: 0.00, lastPaymentDate: '2024-02-22', status: 'PAID' },
];

export const mockAttendance = [
    { id: '1', studentId: '1', studentName: 'Elena Rodriguez', classGroupId: '2', date: '2025-03-29', status: 'PRESENT', schoolId: '1' },
    { id: '2', studentId: '2', studentName: 'Liam Wilson', classGroupId: '3', date: '2025-03-29', status: 'ABSENT', schoolId: '1' },
    { id: '3', studentId: '3', studentName: 'Sophia Chen', classGroupId: '1', date: '2025-03-29', status: 'PRESENT', schoolId: '1' },
];

export const mockDashboardKpis = {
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

export const mockChartData = [
    { month: 'JAN', collected: 24000, expense: 8000 },
    { month: 'FEB', collected: 32000, expense: 12000 },
    { month: 'MAR', collected: 40000, expense: 10000 },
    { month: 'APR', collected: 48000, expense: 16000 },
    { month: 'MAY', collected: 36000, expense: 14000 },
    { month: 'JUN', collected: 44000, expense: 12000 },
];

export const mockActivityFeed = [
    { id: 'act-1', type: 'ADMISSION', title: 'New Admission', description: 'Leo Maxwell (Grade 8-B) was added.', timestamp: new Date(Date.now() - 120000).toISOString(), severity: 'INFO' },
    { id: 'act-2', type: 'PAYMENT', title: 'Fee Payment Received', description: 'Sarah Connor paid $1,200.', timestamp: new Date(Date.now() - 900000).toISOString(), severity: 'INFO' },
    { id: 'act-3', type: 'ALERT', title: 'Inventory Alert', description: 'Stationery stock is below critical.', timestamp: new Date(Date.now() - 3600000).toISOString(), severity: 'WARNING' },
    { id: 'act-4', type: 'ATTENDANCE_SYNC', title: 'Attendance Synced', description: 'Grade 12 logs synchronized.', timestamp: new Date(Date.now() - 10800000).toISOString(), severity: 'INFO' },
];

/** Build a standard success envelope */
export function successEnvelope<T>(data: T, pagination?: { page: number; size: number; total: number } | null) {
    return {
        status: 'success' as const,
        data,
        message: 'OK',
        pagination: pagination ?? null,
    };
}

/** Paginate an array */
export function paginate<T>(items: T[], page = 0, size = 20) {
    const start = page * size;
    const slice = items.slice(start, start + size);
    return {
        data: slice,
        pagination: { page, size, total: items.length, totalPages: Math.ceil(items.length / size) },
    };
}

/** Simulate network delay */
export function delay(ms = 300): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}
