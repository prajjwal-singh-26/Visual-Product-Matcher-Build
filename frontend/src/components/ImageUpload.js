import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  Tabs,
  Tab,
  Alert,
  CircularProgress,
  Fade,
  Zoom,
  Chip,
} from '@mui/material';
import {
  CloudUpload as CloudUploadIcon,
  Link as LinkIcon,
  Image as ImageIcon,
  AutoAwesome as AutoAwesomeIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';

const ImageUpload = ({ onImageProcessed, loading }) => {
  const [tabValue, setTabValue] = useState(0);
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');

  const onDrop = useCallback(
    (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        setError('');
        
        // Validate file type
        if (!file.type.startsWith('image/')) {
          setError('Please select a valid image file');
          return;
        }

        // Validate file size (5MB limit)
        if (file.size > 5 * 1024 * 1024) {
          setError('File size must be less than 5MB');
          return;
        }

        // Process the file
        const formData = new FormData();
        formData.append('image', file);
        onImageProcessed(formData, 'file');
      }
    },
    [onImageProcessed]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
    },
    multiple: false,
    disabled: loading,
  });

  const handleUrlSubmit = () => {
    if (!imageUrl.trim()) {
      setError('Please enter an image URL');
      return;
    }

    // Basic URL validation
    try {
      new URL(imageUrl);
      setError('');
      onImageProcessed({ imageUrl }, 'url');
    } catch {
      setError('Please enter a valid URL');
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setError('');
  };

  return (
    <Paper 
      elevation={0}
      sx={{ 
        p: 4, 
        mb: 3,
        background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
        border: '1px solid rgba(99, 102, 241, 0.1)',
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
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%236366f1" fill-opacity="0.03"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          animation: 'float 25s ease-in-out infinite',
        },
      }}
    >
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 50,
              height: 50,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
              boxShadow: '0 4px 20px rgba(99, 102, 241, 0.3)',
            }}
          >
            <AutoAwesomeIcon sx={{ color: 'white', fontSize: 24 }} />
          </Box>
          <Box>
            <Typography 
              variant="h5" 
              sx={{ 
                fontWeight: 700,
                background: 'linear-gradient(45deg, #1e293b 30%, #64748b 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Upload Image
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Choose your preferred upload method
            </Typography>
          </Box>
        </Box>

        <Tabs 
          value={tabValue} 
          onChange={handleTabChange} 
          sx={{ 
            mb: 3,
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 2,
              mx: 1,
              '&.Mui-selected': {
                background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                color: 'white',
              },
            },
            '& .MuiTabs-indicator': {
              display: 'none',
            },
          }}
        >
          <Tab icon={<CloudUploadIcon />} label="File Upload" />
          <Tab icon={<LinkIcon />} label="Image URL" />
        </Tabs>

        {error && (
          <Fade in timeout={300}>
            <Alert 
              severity="error" 
              sx={{ 
                mb: 3,
                borderRadius: 3,
                '& .MuiAlert-icon': {
                  fontSize: '1.5rem',
                },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Upload Error
              </Typography>
              <Typography variant="body2">
                {error}
              </Typography>
            </Alert>
          </Fade>
        )}

        {tabValue === 0 && (
          <Zoom in timeout={600}>
            <Box
              {...getRootProps()}
              sx={{
                border: '2px dashed',
                borderColor: isDragActive ? '#6366f1' : 'rgba(99, 102, 241, 0.3)',
                borderRadius: 4,
                p: 6,
                textAlign: 'center',
                cursor: 'pointer',
                background: isDragActive 
                  ? 'linear-gradient(145deg, rgba(99, 102, 241, 0.05) 0%, rgba(236, 72, 153, 0.05) 100%)'
                  : 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                  borderColor: '#6366f1',
                  background: 'linear-gradient(145deg, rgba(99, 102, 241, 0.05) 0%, rgba(236, 72, 153, 0.05) 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 32px rgba(99, 102, 241, 0.15)',
                },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: isDragActive 
                    ? 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%236366f1" fill-opacity="0.1"%3E%3Cpath d="M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z"/%3E%3C/g%3E%3C/svg%3E")'
                    : 'none',
                  animation: 'float 15s ease-in-out infinite',
                },
              }}
            >
              <input {...getInputProps()} />
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: isDragActive 
                      ? 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'
                      : 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                    mb: 3,
                    transition: 'all 0.3s ease',
                    border: '2px solid rgba(99, 102, 241, 0.2)',
                  }}
                >
                  <ImageIcon sx={{ 
                    fontSize: 40, 
                    color: isDragActive ? 'white' : '#6366f1',
                    transition: 'all 0.3s ease',
                  }} />
                </Box>
                {isDragActive ? (
                  <Box>
                    <Typography 
                      variant="h5" 
                      sx={{ 
                        fontWeight: 600,
                        background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        mb: 1,
                      }}
                    >
                      Drop the image here...
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Release to upload
                    </Typography>
                  </Box>
                ) : (
                  <Box>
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
                      Drag & drop an image here
                    </Typography>
                    <Typography variant="body1" color="text.secondary" gutterBottom>
                      or click to select a file
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, flexWrap: 'wrap', mt: 2 }}>
                      <Chip label="JPEG" size="small" sx={{ background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }} />
                      <Chip label="PNG" size="small" sx={{ background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }} />
                      <Chip label="GIF" size="small" sx={{ background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }} />
                      <Chip label="WebP" size="small" sx={{ background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }} />
                    </Box>
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                      Maximum file size: 5MB
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
          </Zoom>
        )}

        {tabValue === 1 && (
          <Zoom in timeout={600}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
              <TextField
                fullWidth
                label="Image URL"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/image.jpg"
                disabled={loading}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleUrlSubmit();
                  }
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#6366f1',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#6366f1',
                      borderWidth: 2,
                    },
                  },
                }}
              />
              <Button
                variant="contained"
                onClick={handleUrlSubmit}
                disabled={loading || !imageUrl.trim()}
                sx={{ 
                  minWidth: 140,
                  background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                  borderRadius: 3,
                  textTransform: 'none',
                  fontWeight: 600,
                  py: 1.5,
                  '&:hover': {
                    background: 'linear-gradient(45deg, #4f46e5, #db2777)',
                    transform: 'translateY(-1px)',
                  },
                  '&:disabled': {
                    background: 'rgba(0, 0, 0, 0.12)',
                    color: 'rgba(0, 0, 0, 0.26)',
                  },
                }}
              >
                {loading ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CircularProgress size={16} sx={{ color: 'white' }} />
                    <Typography variant="body2">Processing...</Typography>
                  </Box>
                ) : (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircleIcon sx={{ fontSize: 18 }} />
                    <Typography variant="body2">Process</Typography>
                  </Box>
                )}
              </Button>
            </Box>
          </Zoom>
        )}
      </Box>
    </Paper>
  );
};

export default ImageUpload;
