import express from 'express';
import Task from '../models/Task.js';
import auth, { type AuthRequest } from '../middleware/auth.js';

const router = express.Router();

router.use(auth);
router.post('/', async (req: AuthRequest, res) => {
    try {
        const title: string = typeof req.body.title === 'string'
            ? req.body.title.trim()
            : '';

        const description: string = typeof req.body.description === 'string'
            ? req.body.description.trim()
            : '';

        if (!title) {
            return res.status(400).json({
                error: 'Title is required',
            });
        }

        const task = await Task.create({
            user: req.user!.id,
            title,
            description,
        });

        return res.status(201).json(task);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: 'Internal server error',
        });
    }
});

router.get('/', async (req: AuthRequest, res) => {
    try {
        const tasks = await Task.find({
            user: req.user!.id,
        });

        return res.json(tasks);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: 'Internal server error',
        });
    }
});

export default router;