import { User } from '../classes/User';
import { Attachment } from '../classes/Attachment';

export interface IComment {
    id: string;
    text: string;
    author: User;
    createdAt: Date;
    attachments?: Attachment[];
}

export interface CreateCommentDTO {
    text: string;
    author: string;
}