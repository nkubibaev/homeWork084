import type { AuthRequest } from '../middleware/auth.js';

export const isTaskOwner = (
    task: {
        user: {
            toString(): string;
        };
    },
    req: AuthRequest,
): boolean => {
    return task.user.toString() === req.user!.id;
};