import { CssBaseline, Box } from '@mui/material';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Body from './components/Body';
import Featuring from './components/Featuring';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <Box sx={{ width: '100%', overflowX: 'hidden' }}>
      <CssBaseline />
      <Navbar />
      <Hero />
      <Body />
      <Featuring />
      <Contact />
      <Footer />
    </Box>
  );
}

export default App;
