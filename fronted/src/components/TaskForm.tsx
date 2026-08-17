import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button, Stack, TextField } from '@mui/material';
import { useTaskStore } from '../store/taskStore';

const TaskForm = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const { loading, error, createTask } = useTaskStore();

    const handleSubmit = async (event: SubmitEvent) => {
        event.preventDefault();

        const trimmedTitle = title.trim();

        if (!trimmedTitle) {
            return;
        }

        await createTask(
            trimmedTitle,
            description.trim(),
        );

        setTitle('');
        setDescription('');
    };

    return (
        <Stack
            component="form"
            spacing={2}
            onSubmit={handleSubmit}
            sx={{ mt: 4 }}
        >
            <TextField
                label="Title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                fullWidth
            />

            <TextField
                label="Description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                multiline
                rows={3}
                fullWidth
            />

            {error && (
                <div style={{ color: 'red' }}>
                    {error}
                </div>
            )}

            <Button
                type="submit"
                variant="contained"
                disabled={loading}
            >
                {loading ? 'Creating...' : 'Add task'}
            </Button>
        </Stack>
    );
};

export default TaskForm;