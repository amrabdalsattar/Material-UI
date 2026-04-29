import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
} from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

export default function Body() {
    const features = [
        {
            icon: <SecurityIcon sx={{ fontSize: 60 }} />,
            title: 'Secure & Reliable',
            description: 'Enterprise-grade security with 99.9% uptime guarantee',
        },
        {
            icon: <SpeedIcon sx={{ fontSize: 60 }} />,
            title: 'Lightning Fast',
            description: 'Optimized performance with blazing-fast loading times',
        },
        {
            icon: <SupportAgentIcon sx={{ fontSize: 60 }} />,
            title: '24/7 Support',
            description: 'Expert support team ready to help you anytime',
        },

    ];

    return (
        <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: '#f8f9fa' }}>
            <Container maxWidth="lg">
                {/* Section Title */}
                <Box sx={{ textAlign: 'center', mb: 6 }}>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 'bold',
                            mb: 2,
                            fontSize: { xs: '1.8rem', md: '2.5rem' },
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}
                    >
                        Why Choose Us?
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            color: '#666',
                            fontSize: { xs: '0.95rem', md: '1.1rem' },
                            maxWidth: 600,
                            mx: 'auto',
                        }}
                    >
                        Discover the features that make us the top choice for businesses worldwide
                    </Typography>
                </Box>

                {/* Features Grid */}
                <Grid container spacing={3} sx={{ mb: 6 }}>
                    {features.map((feature, index) => (
                        <Grid item xs={12} sm={6} md={3} key={index}>
                            <Card
                                sx={{
                                    height: '100%',
                                    textAlign: 'center',
                                    transition: 'all 0.3s ease',
                                    border: 'none',
                                    backgroundColor: 'white',
                                    '&:hover': {
                                        transform: 'translateY(-10px)',
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                                    },
                                }}
                            >
                                <CardContent sx={{ pt: 4 }}>
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'center',
                                            mb: 2,
                                            color: '#667eea',
                                        }}
                                    >
                                        {feature.icon}
                                    </Box>
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            fontWeight: 'bold',
                                            mb: 1,
                                            fontSize: { xs: '1rem', md: '1.2rem' },
                                        }}
                                    >
                                        {feature.title}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.6 }}>
                                        {feature.description}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>


            </Container>
        </Box>
    );
}
