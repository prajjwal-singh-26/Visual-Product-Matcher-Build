import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Paper,
  Chip,
  Rating,
  Button,
  Divider,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  ShoppingCart as ShoppingCartIcon,
  Share as ShareIcon,
  Favorite as FavoriteIcon,
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import ProductCard from '../components/ProductCard';
import { productAPI } from '../services/api';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch product details
  const {
    data: product,
    isLoading,
    error,
  } = useQuery(
    ['product', id],
    () => productAPI.getProduct(id),
    {
      enabled: !!id,
    }
  );

  // Fetch related products (same category)
  const {
    data: relatedProductsData,
  } = useQuery(
    ['relatedProducts', product?.data?.category],
    () => productAPI.getProducts({ 
      category: product?.data?.category, 
      limit: 4 
    }),
    {
      enabled: !!product?.data?.category,
    }
  );

  const relatedProducts = relatedProductsData?.data?.products || [];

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
        return 'Limited Stock';
      case 'out-of-stock':
        return 'Out of Stock';
      default:
        return availability;
    }
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: 400,
          }}
        >
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          Failed to load product: {error.response?.data?.error || error.message}
        </Alert>
      </Container>
    );
  }

  if (!product?.data) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">
          Product not found
        </Alert>
      </Container>
    );
  }

  const productData = product.data;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        {/* Product Image */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Box
              component="img"
              src={productData.imageUrl}
              alt={productData.name}
              sx={{
                width: '100%',
                height: 'auto',
                maxHeight: 500,
                objectFit: 'contain',
                borderRadius: 1,
              }}
            />
          </Paper>
        </Grid>

        {/* Product Details */}
        <Grid item xs={12} md={6}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              {productData.name}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Rating
                value={productData.rating}
                precision={0.1}
                readOnly
                size="large"
              />
              <Typography variant="body1" color="text.secondary">
                ({productData.rating}) • {productData.brand}
              </Typography>
            </Box>

            <Typography variant="h3" color="primary" fontWeight="bold" gutterBottom>
              ${productData.price}
            </Typography>

            <Chip
              label={getAvailabilityText(productData.availability)}
              color={getAvailabilityColor(productData.availability)}
              sx={{ mb: 3 }}
            />

            <Typography variant="body1" paragraph>
              {productData.description}
            </Typography>

            {productData.tags && productData.tags.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Tags
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {productData.tags.map((tag, index) => (
                    <Chip
                      key={index}
                      label={tag}
                      variant="outlined"
                      size="small"
                    />
                  ))}
                </Box>
              </Box>
            )}

            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<ShoppingCartIcon />}
                disabled={productData.availability === 'out-of-stock'}
                sx={{ flexGrow: 1 }}
              >
                Add to Cart
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<FavoriteIcon />}
              >
                Wishlist
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<ShareIcon />}
              >
                Share
              </Button>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box>
              <Typography variant="h6" gutterBottom>
                Product Information
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    Category:
                  </Typography>
                  <Typography variant="body2">
                    {productData.category}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    Brand:
                  </Typography>
                  <Typography variant="body2">
                    {productData.brand}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    Availability:
                  </Typography>
                  <Typography variant="body2">
                    {getAvailabilityText(productData.availability)}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <Box sx={{ mt: 6 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            Related Products
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Other products in the {productData.category} category
          </Typography>
          <Grid container spacing={3}>
            {relatedProducts
              .filter(p => p._id !== productData._id)
              .slice(0, 4)
              .map((relatedProduct) => (
                <Grid item xs={12} sm={6} md={3} key={relatedProduct._id}>
                  <ProductCard product={relatedProduct} />
                </Grid>
              ))}
          </Grid>
        </Box>
      )}
    </Container>
  );
};

export default ProductDetailPage;
