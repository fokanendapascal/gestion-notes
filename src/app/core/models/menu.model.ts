import { RegisterRequestDto } from '../../api/model/register-request-dto';

export interface MenuItem {
    label: string;
    path: string;
    roles: RegisterRequestDto.RoleEnum[]; // Rôles autorisés
    icon?: string;
    section?: string;
}
