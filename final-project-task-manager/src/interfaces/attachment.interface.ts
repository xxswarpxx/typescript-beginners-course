import { User } from '../classes/User';

export interface IAttachment {
    id: string;
    filename: string;
    path: string;
    size: number;
    uploadedBy: User;
    uploadedAt: Date;
}

export interface CreateAttachmentDTO {
    filename: string;
    path: string;
    size: number;
    uploadedBy: string;
}