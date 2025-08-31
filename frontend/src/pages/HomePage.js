

import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Fade,
  Slide,
  Zoom,
  Chip,
  Avatar,
} from '@mui/material';
import {
  Search as SearchIcon,
  Upload as UploadIcon,
  Speed as SpeedIcon,
  SmartToy as SmartToyIcon,
  AutoAwesome as AutoAwesomeIcon,
  TrendingUp as TrendingUpIcon,
  Security as SecurityIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: <UploadIcon sx={{ fontSize: 40 }} />,
      title: 'Easy Image Upload',
      description: 'Upload images via file or URL with support for multiple formats',
      color: '#6366f1',
    },
    {
      icon: <SmartToyIcon sx={{ fontSize: 40 }} />,
      title: 'AI-Powered Search',
      description: 'Advanced computer vision technology finds visually similar products',
      color: '#ec4899',
    },
    {
      icon: <SpeedIcon sx={{ fontSize: 40 }} />,
      title: 'Fast Results',
      description: 'Get instant results with our optimized similarity matching algorithm',
      color: '#10b981',
    },
    {
      icon: <AutoAwesomeIcon sx={{ fontSize: 40 }} />,
      title: 'Smart Matching',
      description: 'Intelligent algorithms that understand visual patterns and similarities',
      color: '#f59e0b',
    },
    {
      icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
      title: 'High Accuracy',
      description: 'State-of-the-art machine learning models for precise product matching',
      color: '#8b5cf6',
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      title: 'Secure & Private',
      description: 'Your images are processed securely with complete privacy protection',
      color: '#ef4444',
    },
  ];

  const sampleProducts = [
    {
      name: 'iPhone 15 Pro',
      price: 999,
      imageUrl: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300',
      category: 'Electronics',
      brand: 'Apple',
      rating: 4.8,
    },
    {
      name: 'Nike Air Max 270',
      price: 150,
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300',
      category: 'Footwear',
      brand: 'Nike',
      rating: 4.6,
    },
    {
      name: 'MacBook Pro 16-inch',
      price: 2499,
      imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300',
      category: 'Electronics',
      brand: 'Apple',
      rating: 4.9,
    },
    {
      name: 'Samsung Galaxy S24',
      price: 799,
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300',
      category: 'Electronics',
      brand: 'Samsung',
      rating: 4.7,
    },
    {
      name: 'Adidas Ultraboost 22',
      price: 180,
      imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300',
      category: 'Footwear',
      brand: 'Adidas',
      rating: 4.5,
    },
    {
      name: 'Sony WH-1000XM5',
      price: 399,
      imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300',
      category: 'Audio',
      brand: 'Sony',
      rating: 4.8,
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 12,
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            animation: 'float 20s ease-in-out infinite',
          },
        }}
      >
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
          <Fade in={isVisible} timeout={1000}>
            <Box>
              <Typography 
                variant="h1" 
                component="h1" 
                gutterBottom 
                fontWeight="bold"
                sx={{
                  background: 'linear-gradient(45deg, #ffffff 30%, #f0f0f0 90%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '0 4px 8px rgba(0,0,0,0.3)',
                }}
              >
                Visual Product Matcher
              </Typography>
              <Typography 
                variant="h5" 
                gutterBottom 
                sx={{ 
                  mb: 4, 
                  opacity: 0.95,
                  fontWeight: 400,
                  textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                }}
              >
                Find visually similar products using AI-powered image recognition
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<SearchIcon />}
                  onClick={() => navigate('/search')}
                  sx={{
                    backgroundColor: 'white',
                    color: 'primary.main',
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    borderRadius: 3,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                    '&:hover': {
                      backgroundColor: 'grey.100',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
                    },
                  }}
                >
                  Start Searching
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<UploadIcon />}
                  onClick={() => navigate('/products')}
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    borderRadius: 3,
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  Browse Products
                </Button>
              </Box>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Fade in={isVisible} timeout={1200}>
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography 
              variant="h2" 
              component="h2" 
              gutterBottom
              sx={{
                background: 'linear-gradient(45deg, #6366f1 30%, #ec4899 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 700,
              }}
            >
              How It Works
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ maxWidth: 600, mx: 'auto', fontWeight: 400 }}
            >
              Our advanced AI technology makes finding similar products effortless
            </Typography>
          </Box>
        </Fade>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Slide 
                direction="up" 
                in={isVisible} 
                timeout={800 + index * 200}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    textAlign: 'center',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
                    border: '1px solid rgba(99, 102, 241, 0.1)',
                    borderRadius: 4,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 20px 40px rgba(99, 102, 241, 0.15)',
                      border: '1px solid rgba(99, 102, 241, 0.2)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${feature.color}20 0%, ${feature.color}40 100%)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 3,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.1)',
                        background: `linear-gradient(135deg, ${feature.color}30 0%, ${feature.color}50 100%)`,
                      },
                    }}
                  >
                    <Box sx={{ color: feature.color }}>
                      {feature.icon}
                    </Box>
                  </Box>
                  <Typography 
                    variant="h5" 
                    component="h3" 
                    gutterBottom
                    sx={{ fontWeight: 600, mb: 2 }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ lineHeight: 1.6 }}
                  >
                    {feature.description}
                  </Typography>
                </Paper>
              </Slide>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Sample Products Section */}
      <Box 
        sx={{ 
          background: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)',
          py: 12,
          position: 'relative',
        }}
      >
        <Container maxWidth="lg">
          <Fade in={isVisible} timeout={1400}>
            <Box sx={{ textAlign: 'center', mb: 8 }}>
              <Typography 
                variant="h2" 
                component="h2" 
                gutterBottom
                sx={{
                  background: 'linear-gradient(45deg, #1e293b 30%, #64748b 90%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: 700,
                }}
              >
                Featured Products
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ maxWidth: 600, mx: 'auto', fontWeight: 400 }}
              >
                Discover our diverse collection of products across multiple categories
              </Typography>
            </Box>
          </Fade>

          <Grid container spacing={4}>
            {sampleProducts.map((product, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Zoom 
                  in={isVisible} 
                  timeout={1000 + index * 200}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
                      border: '1px solid rgba(99, 102, 241, 0.1)',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        transform: 'translateY(-12px) scale(1.02)',
                        boxShadow: '0 25px 50px rgba(99, 102, 241, 0.2)',
                        border: '1px solid rgba(99, 102, 241, 0.3)',
                      },
                    }}
                  >
                    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                      <CardMedia
                        component="img"
                        height="220"
                        image={product.imageUrl}
                        alt={product.name}
                        sx={{ 
                          objectFit: 'cover',
                          transition: 'transform 0.3s ease',
                          '&:hover': {
                            transform: 'scale(1.1)',
                          },
                        }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          background: 'rgba(255, 255, 255, 0.9)',
                          backdropFilter: 'blur(10px)',
                          borderRadius: 2,
                          px: 1.5,
                          py: 0.5,
                        }}
                      >
                        <Typography variant="caption" sx={{ fontWeight: 600 }}>
                          ⭐ {product.rating}
                        </Typography>
                      </Box>
                    </Box>
                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Avatar
                          sx={{
                            width: 24,
                            height: 24,
                            fontSize: '0.75rem',
                            mr: 1,
                            background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                          }}
                        >
                          {product.brand.charAt(0)}
                        </Avatar>
                        <Typography variant="caption" color="text.secondary">
                          {product.brand}
                        </Typography>
                      </Box>
                      <Typography 
                        variant="h6" 
                        component="h3" 
                        gutterBottom
                        sx={{ fontWeight: 600, mb: 1 }}
                      >
                        {product.name}
                      </Typography>
                      <Chip
                        label={product.category}
                        size="small"
                        sx={{
                          mb: 2,
                          background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                          color: 'white',
                          fontWeight: 500,
                        }}
                      />
                      <Typography 
                        variant="h5" 
                        color="primary" 
                        fontWeight="bold"
                        sx={{
                          background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        ${product.price}
                      </Typography>
                    </CardContent>
                    <CardActions sx={{ p: 3, pt: 0 }}>
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => navigate('/products')}
                        sx={{
                          background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                          borderRadius: 2,
                          textTransform: 'none',
                          fontWeight: 600,
                          '&:hover': {
                            background: 'linear-gradient(45deg, #4f46e5, #db2777)',
                          },
                        }}
                      >
                        View Similar
                      </Button>
                    </CardActions>
                  </Card>
                </Zoom>
              </Grid>
            ))}
          </Grid>

          <Fade in={isVisible} timeout={2000}>
            <Box sx={{ textAlign: 'center', mt: 6 }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/products')}
                sx={{
                  background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                  px: 6,
                  py: 2,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(99, 102, 241, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #4f46e5, #db2777)',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 40px rgba(99, 102, 241, 0.4)',
                  },
                }}
              >
                Browse All Products
              </Button>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
          color: 'white',
          py: 12,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Cpath d="M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z"/%3E%3C/g%3E%3C/svg%3E")',
            animation: 'float 25s ease-in-out infinite',
          },
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <Fade in={isVisible} timeout={2200}>
            <Box>
              <Typography 
                variant="h2" 
                component="h2" 
                gutterBottom
                sx={{
                  background: 'linear-gradient(45deg, #ffffff 30%, #e2e8f0 90%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: 700,
                  mb: 3,
                }}
              >
                Ready to Find Similar Products?
              </Typography>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 6, 
                  opacity: 0.9,
                  fontWeight: 400,
                  maxWidth: 500,
                  mx: 'auto',
                }}
              >
                Upload an image and discover visually similar products in seconds
              </Typography>
              <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<UploadIcon />}
                  onClick={() => navigate('/search')}
                  sx={{
                    background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                    px: 6,
                    py: 2,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    borderRadius: 3,
                    boxShadow: '0 8px 32px rgba(99, 102, 241, 0.4)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #4f46e5, #db2777)',
                      transform: 'translateY(-3px)',
                      boxShadow: '0 12px 40px rgba(99, 102, 241, 0.5)',
                    },
                  }}
                >
                  Upload Image Now
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<SearchIcon />}
                  onClick={() => navigate('/products')}
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    px: 6,
                    py: 2,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    borderRadius: 3,
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      transform: 'translateY(-3px)',
                    },
                  }}
                >
                  Explore Products
                </Button>
              </Box>
            </Box>
          </Fade>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
