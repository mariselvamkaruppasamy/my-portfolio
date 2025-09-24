// src/theme.ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#0AF7F6', // Bright Cyan
        },
        background: {
            default: '#0D1117', // Very Dark Blue/Black
            paper: '#161B22',   // Dark Grey for cards
        },
        text: {
            primary: '#E6EDF3',
            secondary: '#7D8590',
        },
    },
    typography: {
        fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        h1: {
            fontSize: '4.5rem',
            fontWeight: 700,
            letterSpacing: '-0.5px',
        },
        h2: {
            fontSize: '3rem',
            fontWeight: 700,
            marginBottom: '1rem',
        },
        h3: {
            fontSize: '2.2rem',
            fontWeight: 600,
        },
        h4: {
            fontSize: '1.5rem',
            fontWeight: 600,
        },
        h5: {
            fontSize: '1.2rem',
            fontWeight: 600,
        },
        body1: {
            fontSize: '1rem',
            lineHeight: 1.7,
            color: '#BFC6CF',
        },
        subtitle1: {
            fontSize: '1.1rem',
            color: '#7D8590',
            lineHeight: 1.5,
        }
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: '8px',
                    textTransform: 'none',
                    padding: '10px 20px',
                },
                contained: {
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: '0 0 15px #0AF7F6'
                    }
                }
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    backgroundColor: 'rgba(33, 41, 54, 0.5)',
                    border: '1px solid #30363d',
                    borderRadius: '12px'
                }
            }
        }
    },
});

export default theme;