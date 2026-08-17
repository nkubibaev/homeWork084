import express from 'express';
import bcrypt from 'bcrypt';
import { randomUUID } from 'node:crypto';
import User from '../models/User.js';
import { getCredentials } from '../utils/validation.js';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const credentials = getCredentials(req.body);

        if (!credentials) {
            return res.status(400).json({
                error: 'Username and password are required',
            });
        }

        const { username, password } = credentials;

        const existingUser = await User.findOne({ username });

        if (existingUser) {
            return res.status(400).json({
                error: 'Username already exists',
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const token = randomUUID();

        const user = await User.create({
            username,
            password: hashedPassword,
            token,
        });

        return res.status(201).json({
            id: user._id,
            username: user.username,
            token: user.token,
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: 'Server error',
        });
    }
});

router.post('/sessions', async (req, res) => {
    try {
        const credentials = getCredentials(req.body);

        if (!credentials) {
            return res.status(400).json({
                error: 'Username and password are required',
            });
        }

        const { username, password } = credentials;

        const user = await User.findOne({ username });

        if (!user) {
            return res.status(400).json({
                error: 'Username or password incorrect',
            });
        }

        const correctPassword = await bcrypt.compare(
            password,
            user.password,
        );

        if (!correctPassword) {
            return res.status(400).json({
                error: 'Username or password incorrect',
            });
        }

        return res.json({
            id: user._id,
            username: user.username,
            token: user.token,
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: 'Server error',
        });
    }
});

export default router;