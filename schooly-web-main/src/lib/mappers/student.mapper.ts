import type { StudentDTO } from '../schemas/students.schema';

/** UI ViewModel — what components actually render */
export interface StudentViewModel {
    id: string;
    admissionNumber: string;
    fullName: string;
    firstName: string;
    lastName: string;
    grade: string;           // e.g. "Grade 8-B"
    status: string;
    statusVariant: 'primary' | 'secondary' | 'tertiary' | 'error' | 'surface';
    guardianName: string;
    guardianPhone: string;
    photoUrl: string;
    admissionDate: string;
}

const STATUS_VARIANT: Record<string, StudentViewModel['statusVariant']> = {
    ACTIVE: 'tertiary',
    INACTIVE: 'surface',
    TRANSFERRED: 'secondary',
    GRADUATED: 'primary',
};

export function mapStudentToViewModel(dto: StudentDTO): StudentViewModel {
    const firstName = dto.firstName ?? '';
    const lastName = dto.lastName ?? '';
    const fullName = dto.fullName ?? (`${firstName} ${lastName}`.trim() || 'Unknown');
    const status = dto.enrollmentStatus ?? dto.status ?? 'ACTIVE';

    return {
        id: dto.id,
        admissionNumber: dto.admissionNumber ?? dto.admissionNo ?? '',
        fullName,
        firstName,
        lastName,
        grade: dto.classGroupName ?? `Class ${dto.classId ?? ''}`,
        status,
        statusVariant: STATUS_VARIANT[status] ?? 'surface',
        guardianName: dto.guardianName ?? '',
        guardianPhone: dto.guardianPhone ?? '',
        photoUrl: dto.photoUrl ?? '',
        admissionDate: dto.admissionDate ?? '',
    };
}

export function mapStudentsToViewModels(dtos: StudentDTO[]): StudentViewModel[] {
    return dtos.map(mapStudentToViewModel);
}
