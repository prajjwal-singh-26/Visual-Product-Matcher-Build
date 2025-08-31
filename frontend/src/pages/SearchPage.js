import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  Box,
  Fade,
  Slide,
  Zoom,
  Chip,
} from '@mui/material';
import {
  Search as SearchIcon,
  AutoAwesome as AutoAwesomeIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import { useMutation } from 'react-query';
import ImageUpload from '../components/ImageUpload';
import SearchResults from '../components/SearchResults';
import { uploadAPI, searchAPI } from '../services/api';

const SearchPage = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imageFeatures, setImageFeatures] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    brand: '',
    minSimilarity: 0.1,
    limit: 10,
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Trigger search when image features are available
  useEffect(() => {
    if (imageFeatures) {
      const searchData = {
        features: imageFeatures,
        ...filters,
      };
      searchMutation.mutate(searchData);
    }
  }, [imageFeatures]);

  // Upload mutation
  const uploadMutation = useMutation(
    async ({ type, data }) => {
      if (type === 'file') {
        const response = await uploadAPI.uploadImage(data);
        return response.data;
      } else if (type === 'url') {
        const response = await uploadAPI.processImageUrl(data.imageUrl);
        return response.data;
      }
    },
    {
      onSuccess: (data) => {
        if (data && data.features) {
          setImageFeatures(data.features);
        }
      },
      onError: (error) => {
        console.error('Upload error:', error);
      },
    }
  );

  // Search mutation
  const searchMutation = useMutation(
    async (searchData) => {
      const response = await searchAPI.searchSimilar(searchData);
      return response.data;
    },
    {
      onError: (error) => {
        console.error('Search error:', error);
      },
    }
  );

  const handleImageProcessed = (data, type) => {
    setUploadedImage({ data, type });
    setImageFeatures(null); // Reset features when new image is uploaded
    uploadMutation.mutate({ type, data });
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    if (imageFeatures) {
      const searchData = {
        features: imageFeatures,
        ...newFilters,
      };
      searchMutation.mutate(searchData);
    }
  };

  const handleClearFilters = () => {
    setFilters({
      category: '',
      brand: '',
      minSimilarity: 0.1,
      limit: 10,
    });
  };

  const results = searchMutation.data?.results || [];

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)' }}>
      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Header Section */}
        <Fade in={isVisible} timeout={800}>
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                mb: 3,
                boxShadow: '0 8px 32px rgba(99, 102, 241, 0.3)',
              }}
            >
              <SearchIcon sx={{ color: 'white', fontSize: 40 }} />
            </Box>
            <Typography 
              variant="h2" 
              component="h1" 
              gutterBottom
              sx={{
                background: 'linear-gradient(45deg, #1e293b 30%, #64748b 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 700,
                mb: 2,
              }}
            >
              Visual Product Search
            </Typography>
            <Typography 
              variant="h6" 
              color="text.secondary" 
              sx={{ 
                maxWidth: 600, 
                mx: 'auto', 
                fontWeight: 400,
                mb: 3,
              }}
            >
              Upload an image to find visually similar products in our database
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Chip
                icon={<AutoAwesomeIcon />}
                label="AI Powered"
                sx={{
                  background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                  color: 'white',
                  fontWeight: 600,
                }}
              />
              <Chip
                icon={<TrendingUpIcon />}
                label="High Accuracy"
                sx={{
                  background: 'linear-gradient(45deg, #10b981, #059669)',
                  color: 'white',
                  fontWeight: 600,
                }}
              />
            </Box>
          </Box>
        </Fade>

        {/* Image Upload Section */}
        <Slide direction="up" in={isVisible} timeout={1000}>
          <Box sx={{ mb: 6 }}>
            <ImageUpload
              onImageProcessed={handleImageProcessed}
              loading={uploadMutation.isLoading}
            />
          </Box>
        </Slide>

        {/* Upload Status */}
        {uploadMutation.isLoading && (
          <Zoom in timeout={600}>
            <Paper 
              elevation={0}
              sx={{ 
                p: 4, 
                mb: 4, 
                textAlign: 'center',
                background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
                border: '1px solid rgba(99, 102, 241, 0.1)',
                borderRadius: 4,
              }}
            >
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                  mb: 2,
                }}
              >
                <CircularProgress 
                  sx={{ 
                    color: 'white',
                    '& .MuiCircularProgress-circle': {
                      strokeLinecap: 'round',
                    },
                  }} 
                />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Processing your image...
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Our AI is analyzing visual features to find similar products
              </Typography>
            </Paper>
          </Zoom>
        )}

        {uploadMutation.error && (
          <Fade in timeout={600}>
            <Alert 
              severity="error" 
              sx={{ 
                mb: 4,
                borderRadius: 3,
                '& .MuiAlert-icon': {
                  fontSize: '1.5rem',
                },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Upload Failed
              </Typography>
              <Typography variant="body2">
                {uploadMutation.error.response?.data?.error || uploadMutation.error.message}
              </Typography>
            </Alert>
          </Fade>
        )}

        {uploadMutation.isSuccess && !imageFeatures && (
          <Fade in timeout={600}>
            <Alert 
              severity="warning" 
              sx={{ 
                mb: 4,
                borderRadius: 3,
                '& .MuiAlert-icon': {
                  fontSize: '1.5rem',
                },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                No Features Extracted
              </Typography>
              <Typography variant="body2">
                Image processed but no features extracted. Please try a different image.
              </Typography>
            </Alert>
          </Fade>
        )}

        {/* Search Results */}
        {imageFeatures && (
          <Fade in timeout={1200}>
            <Box>
              <SearchResults
                results={results}
                loading={searchMutation.isLoading}
                error={searchMutation.error?.response?.data?.error || searchMutation.error?.message}
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onClearFilters={handleClearFilters}
              />
            </Box>
          </Fade>
        )}

        {/* No Image Uploaded State */}
        {!uploadedImage && (
          <Slide direction="up" in={isVisible} timeout={1400}>
            <Paper
              elevation={0}
              sx={{
                p: 8,
                textAlign: 'center',
                background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
                border: '2px dashed rgba(99, 102, 241, 0.3)',
                borderRadius: 4,
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%236366f1" fill-opacity="0.05"%3E%3Cpath d="M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z"/%3E%3C/g%3E%3C/svg%3E")',
                  animation: 'float 20s ease-in-out infinite',
                },
              }}
            >
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                    mb: 3,
                    boxShadow: '0 8px 32px rgba(99, 102, 241, 0.3)',
                  }}
                >
                  <SearchIcon sx={{ color: 'white', fontSize: 40 }} />
                </Box>
                <Typography 
                  variant="h5" 
                  sx={{ 
                    fontWeight: 600, 
                    mb: 2,
                    background: 'linear-gradient(45deg, #1e293b 30%, #64748b 90%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Ready to Search?
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary"
                  sx={{ maxWidth: 400, mx: 'auto', lineHeight: 1.6 }}
                >
                  Upload an image above to start searching for visually similar products using our AI-powered technology
                </Typography>
              </Box>
            </Paper>
          </Slide>
        )}
      </Container>
    </Box>
  );
};

export default SearchPage;
