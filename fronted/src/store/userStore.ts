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

export const useUserStore = create<UserState>((set) => ({
    user: null,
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
        set({
            user: null,
            error: null,
        });
    },
}));