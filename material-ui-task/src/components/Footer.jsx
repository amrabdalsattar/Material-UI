import {
    Box,
    Container,
    Grid,
    Typography,
    Link,
    IconButton,
    Divider,
} from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';

export default function Footer() {

    const socialLinks = [
        { icon: <FacebookIcon />, url: '#' },
        { icon: <TwitterIcon />, url: '#' },
        { icon: <LinkedInIcon />, url: '#' },
        { icon: <InstagramIcon />, url: '#' },
    ];

    return (
        <Box
            sx={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                color: 'white',
                pt: { xs: 6, md: 10 },
                pb: 3,
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={4} sx={{ mb: 4 }}>
                    {/* Brand Section */}
                    <Grid item xs={12} sm={6} md={3}>
                        <Typography
                            variant="h5"
                            sx={{
                                fontWeight: 'bold',
                                mb: 2,
                                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            TechHub
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{
                                color: 'rgba(255, 255, 255, 0.7)',
                                mb: 3,
                                lineHeight: 1.6,
                            }}
                        >
                            Transforming businesses through innovative technology solutions. Build, create, and scale with confidence.
                        </Typography>

                        {/* Social Links */}
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            {socialLinks.map((social, index) => (
                                <IconButton
                                    key={index}
                                    component="a"
                                    href={social.url}
                                    sx={{
                                        color: 'white',
                                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                        '&:hover': {
                                            backgroundColor: 'rgba(102, 126, 234, 0.3)',
                                            color: '#f093fb',
                                        },
                                    }}
                                >
                                    {social.icon}
                                </IconButton>
                            ))}
                        </Box>
                    </Grid>


                </Grid>

                <Divider sx={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', my: 3 }} />

                {/* Bottom Section */}
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 2,
                    }}
                >
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                        &copy; 2026 TechHub. All rights reserved.
                    </Typography>

                    {/* Quick Links */}
                    <Box
                        sx={{
                            display: 'flex',
                            gap: 2,
                            flexWrap: 'wrap',
                            justifyContent: { xs: 'center', md: 'flex-end' },
                        }}
                    >
                        <Link
                            href="#"
                            sx={{
                                color: 'rgba(255, 255, 255, 0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s ease',
                                '&:hover': {
                                    color: '#f093fb',
                                },
                            }}
                        >
                            Privacy
                        </Link>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                            •
                        </Typography>
                        <Link
                            href="#"
                            sx={{
                                color: 'rgba(255, 255, 255, 0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s ease',
                                '&:hover': {
                                    color: '#f093fb',
                                },
                            }}
                        >
                            Terms
                        </Link>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                            •
                        </Typography>
                        <Link
                            href="#"
                            sx={{
                                color: 'rgba(255, 255, 255, 0.6)',
                                textDecoration: 'none',
                                fontSize: '0.85rem',
                                transition: 'color 0.3s ease',
                                '&:hover': {
                                    color: '#f093fb',
                                },
                            }}
                        >
                            Cookies
                        </Link>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
