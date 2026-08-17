import { Box, Button, Container, Typography } from '@mui/material';
import AuthForm from './components/AuthForm';
import { useUserStore } from './store/userStore';

const App = () => {
    const { user, logout } = useUserStore();

    if (!user) {
        return (
            <Container maxWidth="md">
                <AuthForm />
            </Container>
        );
    }

    return (
        <Container maxWidth="lg">
            <Box sx={{ mt: 5 }}>
                <Typography variant="h4">
                    Todo List
                </Typography>

                <Typography sx={{ mt: 2 }}>
                    Welcome, {user.username}!
                </Typography>

                <Typography
                    variant="body2"
                    sx={{
                        mt: 2,
                        wordBreak: 'break-all',
                    }}
                >
                    Token: {user.token}
                </Typography>

                <Button
                    variant="outlined"
                    sx={{ mt: 3 }}
                    onClick={logout}
                >
                    Logout
                </Button>
            </Box>
        </Container>
    );
};

export default App;