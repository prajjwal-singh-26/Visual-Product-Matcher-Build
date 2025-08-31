import React, { useState } from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  Rating,
  Avatar,
  Fade,
  Zoom,
} from '@mui/material';
import {
  ShoppingCart as ShoppingCartIcon,
  Visibility as VisibilityIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product, showSimilarity = false }) => {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleViewDetails = () => {
    navigate(`/products/${product._id}`);
  };

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const getAvailabilityColor = (availability) => {
    switch (availability) {
      case 'in-stock':
        return 'success';
      case 'limited':
        return 'warning';
      case 'out-of-stock':
        return 'error';
      default:
        return 'default';
    }
  };

  const getAvailabilityText = (availability) => {
    switch (availability) {
      case 'in-stock':
        return 'In Stock';
      case 'limited':
        return 'Limited';
      case 'out-of-stock':
        return 'Out of Stock';
      default:
        return availability;
    }
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
        border: '1px solid rgba(99, 102, 241, 0.1)',
        borderRadius: 4,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateY(-12px) scale(1.02)',
          boxShadow: '0 25px 50px rgba(99, 102, 241, 0.2)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
        },
      }}
    >
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <Fade in={imageLoaded} timeout={600}>
          <CardMedia
            component="img"
            height="220"
            image={product.imageUrl}
            alt={product.name}
            onLoad={() => setImageLoaded(true)}
            sx={{
              objectFit: 'cover',
              backgroundColor: 'grey.100',
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'scale(1.1)',
              },
            }}
          />
        </Fade>
        
        {/* Favorite Button */}
        <Zoom in timeout={300}>
          <Button
            onClick={handleToggleFavorite}
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              minWidth: 'auto',
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              '&:hover': {
                background: 'rgba(255, 255, 255, 1)',
                transform: 'scale(1.1)',
              },
            }}
          >
            {isFavorite ? (
              <FavoriteIcon sx={{ color: '#ef4444', fontSize: 20 }} />
            ) : (
              <FavoriteBorderIcon sx={{ color: '#64748b', fontSize: 20 }} />
            )}
          </Button>
        </Zoom>

        {showSimilarity && (
          <Zoom in timeout={500}>
            <Box
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                color: 'white',
                px: 2,
                py: 1,
                borderRadius: 3,
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              <Typography variant="caption" fontWeight="bold">
                {Math.round(product.similarity * 100)}% match
              </Typography>
            </Box>
          </Zoom>
        )}
        
        <Chip
          label={getAvailabilityText(product.availability)}
          color={getAvailabilityColor(product.availability)}
          size="small"
          sx={{
            position: 'absolute',
            bottom: 12,
            left: 12,
            fontWeight: 600,
            backdropFilter: 'blur(10px)',
          }}
        />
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
            {product.brand.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
            {product.brand}
          </Typography>
        </Box>

        <Typography
          variant="h6"
          component="h3"
          gutterBottom
          sx={{
            fontSize: '1.1rem',
            fontWeight: 600,
            lineHeight: 1.3,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            mb: 1,
          }}
        >
          {product.name}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.4,
          }}
        >
          {product.description}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Rating
            value={product.rating}
            precision={0.1}
            size="small"
            readOnly
            sx={{
              '& .MuiRating-iconFilled': {
                color: '#fbbf24',
              },
            }}
          />
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
            ({product.rating})
          </Typography>
        </Box>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 'bold',
            mb: 2,
            background: 'linear-gradient(45deg, #6366f1, #ec4899)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          ${product.price}
        </Typography>

        {product.tags && product.tags.length > 0 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {product.tags.slice(0, 3).map((tag, index) => (
              <Chip
                key={index}
                label={tag}
                size="small"
                sx={{
                  fontSize: '0.7rem',
                  background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                  color: 'white',
                  fontWeight: 500,
                }}
              />
            ))}
            {product.tags.length > 3 && (
              <Chip
                label={`+${product.tags.length - 3}`}
                size="small"
                variant="outlined"
                sx={{ fontSize: '0.7rem' }}
              />
            )}
          </Box>
        )}
      </CardContent>

      <CardActions sx={{ p: 3, pt: 0 }}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<VisibilityIcon />}
          onClick={handleViewDetails}
          sx={{
            mr: 1,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
            borderColor: 'rgba(99, 102, 241, 0.3)',
            color: '#6366f1',
            '&:hover': {
              borderColor: '#6366f1',
              backgroundColor: 'rgba(99, 102, 241, 0.05)',
              transform: 'translateY(-1px)',
            },
          }}
        >
          View Details
        </Button>
        <Button
          variant="contained"
          startIcon={<ShoppingCartIcon />}
          disabled={product.availability === 'out-of-stock'}
          sx={{
            minWidth: 120,
            background: 'linear-gradient(45deg, #6366f1, #ec4899)',
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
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
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
