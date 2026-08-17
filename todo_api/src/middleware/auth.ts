import type { Request, Response, NextFunction } from 'express';
import User from '../models/User.js';

export interface AuthRequest extends Request {
    user?: {
        id: string;
        username: string;
        token: string;
    };
}

const auth = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization) {
            res.status(401).json({
                error: 'Authorization header is required',
            });
            return;
        }

        const [type, token] = authorization.split(' ');

        if (type !== 'Bearer' || !token) {
            res.status(401).json({
                error: 'Invalid authorization format',
            });
            return;
        }

        const user = await User.findOne({ token });

        if (!user) {
            res.status(401).json({
                error: 'Invalid token',
            });
            return;
        }

        req.user = {
            id: user._id.toString(),
            username: user.username,
            token: user.token,
        };

        next();
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Server error',
        });
    }
};

export default auth;