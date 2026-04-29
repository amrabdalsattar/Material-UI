import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Container,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemText,
} from '@mui/material';
import { useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const navItems = ['Home', 'Features', 'Services', 'Pricing', 'Contact'];

    const drawer = (
        <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ my: 2, fontWeight: 'bold' }}>
                TechHub
            </Typography>
            <List>
                {navItems.map((item) => (
                    <ListItem key={item} disablePadding>
                        <ListItemText
                            primary={item}
                            sx={{
                                textAlign: 'center',
                                cursor: 'pointer',
                                py: 1,
                                '&:hover': { color: '#1976d2' },
                            }}
                        />
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <AppBar
            position="sticky"
            sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                boxShadow: '0 4px 20px 0 rgba(0,0,0,0.1)',
            }}
        >
            <Container maxWidth="lg">
                <Toolbar
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        py: 1,
                    }}
                >
                    {/* Logo */}
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 'bold',
                            color: 'white',
                            letterSpacing: 1,
                            cursor: 'pointer',
                        }}
                    >
                        TechHub
                    </Typography>

                    {/* Desktop Navigation */}
                    <Box
                        sx={{
                            display: { xs: 'none', md: 'flex' },
                            gap: 3,
                            alignItems: 'center',
                        }}
                    >
                        {navItems.map((item) => (
                            <Typography
                                key={item}
                                variant="body1"
                                sx={{
                                    color: 'white',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-2px)',
                                        opacity: 0.8,
                                    },
                                }}
                            >
                                {item}
                            </Typography>
                        ))}
                        <Button
                            variant="contained"
                            sx={{
                                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                color: 'white',
                                fontWeight: 'bold',
                                px: 3,
                                '&:hover': {
                                    transform: 'scale(1.05)',
                                },
                            }}
                        >
                            Get Started
                        </Button>
                    </Box>

                    {/* Mobile Menu Button */}
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ display: { md: 'none' } }}
                    >
                        {mobileOpen ? <CloseIcon /> : <MenuIcon />}
                    </IconButton>
                </Toolbar>
            </Container>

            {/* Mobile Drawer */}
            <Drawer
                anchor="top"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                sx={{ display: { md: 'none' } }}
            >
                {drawer}
            </Drawer>
        </AppBar>
    );
}
