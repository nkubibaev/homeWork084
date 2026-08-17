import { create } from 'zustand';
import axios from 'axios';
import api from '../api/axios';

interface User {
    id: string;
    username: string;
    token: string;
}

interface UserState {
    user: User | null;
    loading: boolean;
    error: string | null;
    register: (username: string, password: string) => Promise<void>;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
}

const USER_STORAGE_KEY = 'todo_user';

const getStoredUser = (): User | null => {
    const storedUser = localStorage.getItem(USER_STORAGE_KEY);

    if (!storedUser) {
        return null;
    }

    try {
        return JSON.parse(storedUser) as User;
    } catch {
        localStorage.removeItem(USER_STORAGE_KEY);
        return null;
    }
};

export const useUserStore = create<UserState>((set) => ({
    user: getStoredUser(),
    loading: false,
    error: null,

    register: async (username, password) => {
        set({
            loading: true,
            error: null,
        });

        try {
            const response = await api.post<User>('/users', {
                username,
                password,
            });

            localStorage.setItem(
                USER_STORAGE_KEY,
                JSON.stringify(response.data),
            );

            set({
                user: response.data,
                loading: false,
            });
        } catch (error) {
            let message = 'Registration failed';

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

    login: async (username, password) => {
        set({
            loading: true,
            error: null,
        });

        try {
            const response = await api.post<User>('/users/sessions', {
                username,
                password,
            });

            localStorage.setItem(
                USER_STORAGE_KEY,
                JSON.stringify(response.data),
            );

            set({
                user: response.data,
                loading: false,
            });
        } catch (error) {
            let message = 'Login failed';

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

    logout: () => {
        localStorage.removeItem(USER_STORAGE_KEY);

        set({
            user: null,
            error: null,
        });
    },
}));