import type { StaffDTO } from '../schemas/staff.schema';

export interface StaffViewModel {
    id: string;
    fullName: string;
    department: string;
    designation: string;
    email: string;
    phone: string;
    photoUrl: string;
    status: string;
    statusVariant: 'primary' | 'secondary' | 'tertiary' | 'error' | 'surface';
    salary: number;
    joiningDate: string;
}

const STATUS_VARIANT: Record<string, StaffViewModel['statusVariant']> = {
    ACTIVE: 'tertiary',
    INACTIVE: 'surface',
    ON_LEAVE: 'secondary',
};

export function mapStaffToViewModel(dto: StaffDTO): StaffViewModel {
    const firstName = dto.firstName ?? '';
    const lastName = dto.lastName ?? '';
    const status = dto.status ?? 'ACTIVE';

    return {
        id: dto.id,
        fullName: dto.fullName ?? (`${firstName} ${lastName}`.trim() || 'Unknown'),
        department: dto.department ?? '',
        designation: dto.designation ?? '',
        email: dto.email ?? '',
        phone: dto.phone ?? '',
        photoUrl: dto.photoUrl ?? '',
        status,
        statusVariant: STATUS_VARIANT[status] ?? 'surface',
        salary: dto.salary ?? 0,
        joiningDate: dto.joiningDate ?? '',
    };
}

export function mapStaffListToViewModels(dtos: StaffDTO[]): StaffViewModel[] {
    return dtos.map(mapStaffToViewModel);
}
