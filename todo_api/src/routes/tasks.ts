import express from 'express';
import Task from '../models/Task.js';
import auth, { type AuthRequest } from '../middleware/auth.js';
import { isTaskOwner } from '../utils/task.js';
import { isTaskStatus } from '../utils/validation.js';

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

router.put('/:id', async (req: AuthRequest, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                error: 'Task not found',
            });
        }

        if (!isTaskOwner(task, req)) {
            return res.status(403).json({
                error: 'You can edit only your tasks',
            });
        }

        const title: string = typeof req.body.title === 'string'
            ? req.body.title.trim()
            : undefined;

        const description: string = typeof req.body.description === 'string'
            ? req.body.description.trim()
            : undefined;

        const status = req.body.status;

        if (title !== undefined && !title) {
            return res.status(400).json({
                error: 'Title cannot be empty',
            });
        }

        if (status !== undefined && !isTaskStatus(status)) {
            return res.status(400).json({
                error: 'Invalid status',
            });
        }

        if (title !== undefined) {
            task.title = title;
        }

        if (description !== undefined) {
            task.description = description;
        }

        if (status !== undefined) {
            task.status = status;
        }

        await task.save();

        return res.json(task);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: 'Server error',
        });
    }
});

router.delete('/:id', async (req: AuthRequest, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                error: 'Task not found',
            });
        }

        if (!isTaskOwner(task, req)) {
            return res.status(403).json({
                error: 'You can delete only your tasks',
            });
        }

        await task.deleteOne();

        return res.json({
            message: 'Task deleted successfully',
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: 'Server error',
        });
    }
});

export default router;