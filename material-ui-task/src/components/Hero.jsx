import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Paper,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

export default function Hero() {
    return (
        <Box
            sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                minHeight: { xs: '70vh', md: '90vh' },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                py: { xs: 4, md: 0 },
            }}
        >
            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                <Grid container spacing={4} alignItems="center">
                    {/* Left Content */}
                    <Grid item xs={12} md={6}>
                        <Box sx={{ mb: { xs: 3, md: 0 } }}>
                            <Typography
                                variant="h3"
                                sx={{
                                    fontWeight: 'bold',
                                    color: 'white',
                                    mb: 2,
                                    fontSize: { xs: '2rem', md: '3.5rem' },
                                    lineHeight: 1.2,
                                }}
                            >
                                Welcome to TechHub
                            </Typography>
                            <Typography
                                variant="h6"
                                sx={{
                                    color: 'rgba(255, 255, 255, 0.9)',
                                    mb: 3,
                                    fontSize: { xs: '0.95rem', md: '1.1rem' },
                                    lineHeight: 1.6,
                                }}
                            >
                                Transform your ideas into reality with our cutting-edge technology solutions. Build, create, and innovate like never before.
                            </Typography>

                            <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                                <Button
                                    variant="contained"
                                    endIcon={<ArrowForwardIcon />}
                                    sx={{
                                        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                        color: 'white',
                                        fontWeight: 'bold',
                                        py: 1.5,
                                        px: 4,
                                        fontSize: '1rem',
                                        '&:hover': {
                                            transform: 'translateY(-3px)',
                                            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                                        },
                                    }}
                                >
                                    Get Started Now
                                </Button>
                                <Button
                                    variant="outlined"
                                    sx={{
                                        color: 'white',
                                        borderColor: 'white',
                                        fontWeight: 'bold',
                                        py: 1.5,
                                        px: 4,
                                        fontSize: '1rem',
                                        '&:hover': {
                                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                            borderColor: 'white',
                                        },
                                    }}
                                >
                                    Learn More
                                </Button>
                            </Box>
                        </Box>
                    </Grid>

                    {/* Right Illustration */}
                    <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Paper
                            elevation={20}
                            sx={{
                                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                borderRadius: 4,
                                p: 4,
                                width: '100%',
                                maxWidth: 400,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <Box sx={{ textAlign: 'center' }}>
                                <RocketLaunchIcon
                                    sx={{
                                        fontSize: { xs: 100, md: 150 },
                                        color: 'white',
                                        mb: 2,
                                        animation: 'float 3s ease-in-out infinite',
                                        '@keyframes float': {
                                            '0%, 100%': { transform: 'translateY(0)' },
                                            '50%': { transform: 'translateY(-20px)' },
                                        },
                                    }}
                                />
                                <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>
                                    Launch Your Dreams
                                </Typography>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
