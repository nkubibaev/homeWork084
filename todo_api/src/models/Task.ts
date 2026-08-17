import mongoose from 'mongoose';
import type { TaskFields } from '../types.js';

interface TaskDocument extends Omit<TaskFields, 'user'> {
    user: mongoose.Types.ObjectId;
}

const taskSchema = new mongoose.Schema<TaskDocument>({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        default: '',
    },
    status: {
        type: String,
        enum: ['new', 'in_progress', 'complete'],
        default: 'new',
    },
});


const Task = mongoose.model<TaskDocument>('Task', taskSchema);
export default Task;