import express from 'express';
import mongoose from 'mongoose';
import './models/User.js';
import './models/Task.js';
import usersRouter from './routes/users.js';
import tasksRouter from './routes/tasks.js';
import cors from 'cors';

const app = express();
const port = 8000;
const mongo_url = 'mongodb://127.0.0.1:27017/todo_app';

app.use(cors());
app.use(express.json());
app.use('/users', usersRouter);
app.use('/tasks', tasksRouter);

const start = async (): Promise<void> => {
    try {
        await mongoose.connect(mongo_url);

        app.listen(port, () => {
            console.log(`Server started on port http://localhost:${port}`);
        });
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error);
    }
};

start();