import { useEffect } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import AuthForm from './components/AuthForm';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { useUserStore } from './store/userStore';
import { useTaskStore } from './store/taskStore';

const App = () => {
    const {
        user,
        logout,
    } = useUserStore();

    const fetchTasks = useTaskStore(
        (state) => state.fetchTasks,
    );

    useEffect(() => {
        if (user) {
            void fetchTasks();
        }
    }, [user, fetchTasks]);

    if (!user) {
        return (
            <Container maxWidth="md">
                <AuthForm />
            </Container>
        );
    }

    return (
        <Container maxWidth="md">
            <Box sx={{ mt: 5, pb: 5 }}>
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <Typography variant="h4">
                        Todo List
                    </Typography>

                    <Button
                        variant="outlined"
                        onClick={logout}
                    >
                        Logout
                    </Button>
                </Box>

                <Typography sx={{ mt: 2 }}>
                    Welcome, {user.username}!
                </Typography>

                <TaskForm />

                <TaskList />
            </Box>
        </Container>
    );
};

export default App;