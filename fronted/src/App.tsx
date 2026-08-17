import { Container, Typography } from '@mui/material';

const App = () => {
  return (
      <Container maxWidth="md">
        <Typography
            variant="h3"
            component="h1"
            sx={{ mt: 5 }}
        >
          Todo List
        </Typography>
      </Container>
  );
};

export default App;