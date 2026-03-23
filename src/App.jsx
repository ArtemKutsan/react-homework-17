import './App.css';
import { useState } from 'react';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import styled from '@emotion/styled';

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    text: {
      primary: '#000000',
    },
    textContrast: {
      primary: '#ffffff',
    },
  },
});

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
    },
    text: {
      primary: '#ffffff',
    },
    textContrast: {
      primary: '#000000',
    },
  },
});

const ToggleButton = styled('button')(({ theme }) => ({
  padding: '0.5rem 1rem',
  borderRadius: '0.75rem',
  border: 'none',
  cursor: 'pointer',
  fontSize: '16px',
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.textContrast.primary,
  transition: '0.3s',

  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
  },
}));

function App() {
  const [isDark, setIsDark] = useState(false);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const currentTheme = isDark ? darkTheme : lightTheme;

  return (
    <>
      <ThemeProvider theme={currentTheme}>
        <CssBaseline />
        <Box component="main" sx={{ py: 8 }}>
          <Box component="section">
            <Container maxWidth="md">
              <Typography variant="h1" color="text.primary">
                React Homework 17
              </Typography>
              <Typography variant="h2" color="text.primary">
                Задача 1: React приложение с переключением тем с использованием Material UI и
                Emotion
              </Typography>
              <ToggleButton onClick={handleToggleTheme}>
                {!isDark ? 'Dark Mode' : 'Light Mode'}
              </ToggleButton>
            </Container>
          </Box>
        </Box>
      </ThemeProvider>
    </>
  );
}

export default App;
