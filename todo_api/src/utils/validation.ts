export interface Credentials {
    username: string;
    password: string;
}

export const getCredentials = (body: unknown): Credentials | null => {
    if (!body || typeof body !== 'object') {
        return null;
    }

    const { username, password } = body as {
        username?: unknown;
        password?: unknown;
    };

    if (typeof username !== 'string' || typeof password !== 'string') {
        return null;
    }

    const trimmedUsername = username.trim();

    if (!trimmedUsername || !password.trim()) {
        return null;
    }

    return {
        username: trimmedUsername,
        password,
    };
};