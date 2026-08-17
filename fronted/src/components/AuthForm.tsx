import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Box, Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { useUserStore } from '../store/userStore';

const AuthForm = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);

    const { loading, error, login, register } = useUserStore();

    const handleSubmit = async (event: SubmitEvent) => {
        event.preventDefault();

        const trimmedUsername = username.trim();

        if (!trimmedUsername || !password.trim()) {
            return;
        }

        if (isLogin) {
            await login(trimmedUsername, password);
        } else {
            await register(trimmedUsername, password);
        }
    };

    const handleModeChange = () => {
        setIsLogin((previous) => !previous);
    };

    return (
        <Paper
            elevation={3}
            sx={{
                maxWidth: 400,
                mx: 'auto',
                mt: 8,
                p: 3,
            }}
        >
            <Typography
                variant="h5"
                component="h1"
                sx={{ mb: 3 }}
            >
                {isLogin ? 'Login' : 'Registration'}
            </Typography>

            <Box
                component="form"
                onSubmit={handleSubmit}
            >
                <Stack spacing={2}>
                    <TextField
                        label="Username"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                        fullWidth
                    />

                    <TextField
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        fullWidth
                    />

                    {error && (
                        <Typography color="error">
                            {error}
                        </Typography>
                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={loading}
                    >
                        {loading
                            ? 'Loading...'
                            : isLogin
                                ? 'Login'
                                : 'Register'}
                    </Button>

                    <Button
                        type="button"
                        onClick={handleModeChange}
                        disabled={loading}
                    >
                        {isLogin
                            ? 'Create account'
                            : 'Already have an account?'}
                    </Button>
                </Stack>
            </Box>
        </Paper>
    );
};

export default AuthForm;