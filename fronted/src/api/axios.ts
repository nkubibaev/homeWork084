import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000',
});

api.interceptors.request.use((config) => {
    const storedUser = localStorage.getItem('todo_user');

    if (storedUser) {
        try {
            const user = JSON.parse(storedUser) as {
                token: string;
            };

            if (user.token) {
                config.headers.Authorization = `Bearer ${user.token}`;
            }
        } catch {
            localStorage.removeItem('todo_user');
        }
    }

    return config;
});

export default api;