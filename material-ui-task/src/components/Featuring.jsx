import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Chip,
    Rating,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function Featuring() {
    const testimonials = [
        {
            name: 'Kareem Mahmoud',
            role: 'CEO, Tech Startup',
            rating: 5,
            message: 'TechHub has transformed the way we build applications. Absolutely amazing!',
            badge: 'Verified User',
        },
        {
            name: 'Ahmed Hamada',
            role: 'Full Stack Developer',
            rating: 5,
            message: 'The best platform Ive ever used. Highly recommended for all developers.',
            badge: 'Premium Member',
        },
        {
            name: 'Hossam Gamal',
            role: 'Software Engineer',
            rating: 5,
            message: 'Exceptional service and incredible support team. Worth every penny!',
            badge: 'Enterprise User',
        },
    ];

    return (
        <Box sx={{ py: { xs: 6, md: 10 } }}>
            <Container maxWidth="lg">


                {/* Testimonials Section */}
                <Box>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 'bold',
                            textAlign: 'center',
                            mb: 6,
                            fontSize: { xs: '1.8rem', md: '2.5rem' },
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}
                    >
                        What Our Users Say
                    </Typography>

                    <Grid container spacing={3}>
                        {testimonials.map((testimonial, index) => (
                            <Grid item xs={12} md={4} key={index}>
                                <Card
                                    sx={{
                                        height: '100%',
                                        p: 3,
                                        transition: 'all 0.3s ease',
                                        background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)',
                                        border: '1px solid #e0e0e0',
                                        '&:hover': {
                                            transform: 'translateY(-8px)',
                                            boxShadow: '0 15px 40px rgba(0,0,0,0.12)',
                                        },
                                    }}
                                >
                                    <CardContent sx={{ p: 0 }}>
                                        {/* Rating */}
                                        <Box sx={{ mb: 2 }}>
                                            <Rating
                                                value={testimonial.rating}
                                                readOnly
                                                icon={<StarIcon sx={{ color: '#ffc107' }} />}
                                                emptyIcon={<StarIcon sx={{ color: '#ddd' }} />}
                                            />
                                        </Box>

                                        {/* Message */}
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                mb: 3,
                                                color: '#666',
                                                fontStyle: 'italic',
                                                lineHeight: 1.6,
                                            }}
                                        >
                                            "{testimonial.message}"
                                        </Typography>

                                        {/* Badge */}
                                        <Box sx={{ mb: 2 }}>
                                            <Chip
                                                icon={<CheckCircleIcon />}
                                                label={testimonial.badge}
                                                size="small"
                                                sx={{
                                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                    color: 'white',
                                                }}
                                            />
                                        </Box>

                                        {/* Author Info */}
                                        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                                            {testimonial.name}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: '#999' }}>
                                            {testimonial.role}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
}
