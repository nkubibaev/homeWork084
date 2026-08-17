export interface UserFields {
    username: string;
    password: string;
    token: string;
}

export interface TaskFields {
    user: string;
    title: string;
    description?: string;
    status: TaskStatus;
}

export type TaskStatus = 'new' | 'in_progress' | 'complete';
