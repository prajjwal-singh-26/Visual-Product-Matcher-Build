import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  useTheme,
  useMediaQuery,
  Fade,
  Chip,
} from '@mui/material';
import {
  Search as SearchIcon,
  ShoppingBag as ShoppingBagIcon,
  Home as HomeIcon,
  AutoAwesome as AutoAwesomeIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <AppBar 
      position="sticky" 
      elevation={isScrolled ? 8 : 0}
      sx={{
        background: isScrolled 
          ? 'rgba(99, 102, 241, 0.95)' 
          : 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
      }}
    >
      <Toolbar sx={{ py: 1 }}>
        <Fade in timeout={800}>
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              background: 'linear-gradient(45deg, #ffffff 30%, #f0f0f0 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
              },
            }}
            onClick={() => handleNavigation('/')}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
              }}
            >
              <AutoAwesomeIcon sx={{ color: 'white', fontSize: 20 }} />
            </Box>
            {!isMobile && (
              <Box>
                <Box sx={{ fontSize: '1.1rem', fontWeight: 700 }}>
                  Visual Product Matcher
                </Box>
                <Chip
                  label="AI Powered"
                  size="small"
                  sx={{
                    height: 16,
                    fontSize: '0.65rem',
                    background: 'rgba(255, 255, 255, 0.2)',
                    color: 'white',
                    fontWeight: 500,
                    mt: 0.5,
                  }}
                />
              </Box>
            )}
          </Typography>
        </Fade>

        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Button
            color="inherit"
            startIcon={<HomeIcon />}
            onClick={() => handleNavigation('/')}
            sx={{
              backgroundColor: isActive('/') ? 'rgba(255,255,255,0.2)' : 'transparent',
              borderRadius: 2,
              px: 2,
              py: 1,
              fontWeight: 600,
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.15)',
                transform: 'translateY(-1px)',
              },
            }}
          >
            {!isMobile && 'Home'}
          </Button>

          <Button
            color="inherit"
            startIcon={<SearchIcon />}
            onClick={() => handleNavigation('/search')}
            sx={{
              backgroundColor: isActive('/search') ? 'rgba(255,255,255,0.2)' : 'transparent',
              borderRadius: 2,
              px: 2,
              py: 1,
              fontWeight: 600,
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.15)',
                transform: 'translateY(-1px)',
              },
            }}
          >
            {!isMobile && 'Search'}
          </Button>

          <Button
            color="inherit"
            startIcon={<ShoppingBagIcon />}
            onClick={() => handleNavigation('/products')}
            sx={{
              backgroundColor: isActive('/products') ? 'rgba(255,255,255,0.2)' : 'transparent',
              borderRadius: 2,
              px: 2,
              py: 1,
              fontWeight: 600,
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.15)',
                transform: 'translateY(-1px)',
              },
            }}
          >
            {!isMobile && 'Products'}
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
