import { create } from 'zustand';
import axios from 'axios';
import api from '../api/axios';

export type TaskStatus = 'new' | 'in_progress' | 'complete';

export interface Task {
    _id: string;
    user: string;
    title: string;
    description: string;
    status: TaskStatus;
}

interface TaskState {
    tasks: Task[];
    loading: boolean;
    error: string | null;
    fetchTasks: () => Promise<void>;
    createTask: (
        title: string,
        description: string,
    ) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set) => ({
    tasks: [],
    loading: false,
    error: null,

    fetchTasks: async () => {
        set({
            loading: true,
            error: null,
        });

        try {
            const response = await api.get<Task[]>('/tasks');

            set({
                tasks: response.data,
                loading: false,
            });
        } catch (error) {
            let message = 'Failed to load tasks';

            if (axios.isAxiosError(error)) {
                const serverMessage = error.response?.data?.error;

                if (typeof serverMessage === 'string') {
                    message = serverMessage;
                }
            }

            set({
                loading: false,
                error: message,
            });
        }
    },

    createTask: async (title, description) => {
        set({
            loading: true,
            error: null,
        });

        try {
            const response = await api.post<Task>('/tasks', {
                title,
                description,
            });

            set((state) => ({
                tasks: [...state.tasks, response.data],
                loading: false,
            }));
        } catch (error) {
            let message = 'Failed to create task';

            if (axios.isAxiosError(error)) {
                const serverMessage = error.response?.data?.error;

                if (typeof serverMessage === 'string') {
                    message = serverMessage;
                }
            }

            set({
                loading: false,
                error: message,
            });
        }
    },
}));