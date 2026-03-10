import { UserRole } from '../types/enums';

export interface IUser {
    id: string;
    username: string;
    email: string;
    role: UserRole;
    createdAt: Date;
    tasks: string[];
}

export interface CreateUserDTO {
    username: string;
    email: string;
    role: UserRole;
}

export interface UpdateUserDTO {
    username?: string;
    email?: string;
    role?: UserRole;
}

export interface UserPermissions {
    [permission: string]: boolean;
}