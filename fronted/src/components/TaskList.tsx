import {
    Alert,
    Card,
    CardContent,
    CircularProgress,
    Stack,
    Typography,
} from '@mui/material';

import { useTaskStore } from '../store/taskStore';

const TaskList = () => {
    const {
        tasks,
        loading,
        error,
    } = useTaskStore();

    if (loading && tasks.length === 0) {
        return (
            <Stack sx={{ mt: 4, alignItems: 'center' }}>
                <CircularProgress />
            </Stack>
        );
    }

    if (error) {
        return (
            <Alert
                severity="error"
                sx={{ mt: 4 }}
            >
                {error}
            </Alert>
        );
    }

    if (tasks.length === 0) {
        return (
            <Typography
                sx={{ mt: 4 }}
                color="text.secondary"
            >
                No tasks yet.
            </Typography>
        );
    }

    return (
        <Stack spacing={2} sx={{ mt: 4 }}>
            {tasks.map((task) => (
                <Card key={task._id}>
                    <CardContent>
                        <Typography variant="h6">
                            {task.title}
                        </Typography>

                        {task.description && (
                            <Typography
                                sx={{ mt: 1 }}
                                color="text.secondary"
                            >
                                {task.description}
                            </Typography>
                        )}

                        <Typography
                            variant="body2"
                            sx={{ mt: 2 }}
                        >
                            Status: {task.status}
                        </Typography>
                    </CardContent>
                </Card>
            ))}
        </Stack>
    );
};

export default TaskList;