import express from 'express';
import mongoose from 'mongoose';

const app = express();
const port = 8000;
const mongo_url = 'mongodb://127.0.0.1:27017/todo_app';

app.use(express.json());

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