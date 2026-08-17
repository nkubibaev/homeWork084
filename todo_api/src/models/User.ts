import mongoose from 'mongoose';
import type { UserFields } from '../types.js';

const userSchema = new mongoose.Schema<UserFields>({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    token: {
        type: String,
        required: true,
        unique: true,
    },
});


const User = mongoose.model<UserFields>('User', userSchema);
export default User;