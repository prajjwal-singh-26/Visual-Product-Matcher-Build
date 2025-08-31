import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Chip,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  FilterList as FilterListIcon,
  Clear as ClearIcon,
} from '@mui/icons-material';
import ProductCard from './ProductCard';

const SearchResults = ({
  results = [],
  loading = false,
  error = null,
  filters = {},
  onFiltersChange = () => {},
  onClearFilters = () => {},
}) => {
  const {
    category = '',
    brand = '',
    minSimilarity = 0.1,
    limit = 10,
  } = filters;

  const categories = [
    'electronics',
    'clothing',
    'home',
    'sports',
    'books',
    'beauty',
    'automotive',
    'toys',
  ];

  const brands = [
    'Apple',
    'Samsung',
    'Nike',
    'Adidas',
    'Sony',
    'Dell',
    'BMW',
    'Tesla',
    'LEGO',
    'Nintendo',
  ];

  if (loading) {
    return (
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
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 3 }}>
        {error}
      </Alert>
    );
  }

  return (
    <Box>
      {/* Filters */}
      <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <FilterListIcon />
          <Typography variant="h6">Filters</Typography>
          {(category || brand || minSimilarity > 0.1) && (
            <Button
              size="small"
              startIcon={<ClearIcon />}
              onClick={onClearFilters}
              sx={{ ml: 'auto' }}
            >
              Clear All
            </Button>
          )}
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Category</InputLabel>
              <Select
                value={category}
                label="Category"
                onChange={(e) =>
                  onFiltersChange({ ...filters, category: e.target.value })
                }
              >
                <MenuItem value="">All Categories</MenuItem>
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Brand</InputLabel>
              <Select
                value={brand}
                label="Brand"
                onChange={(e) =>
                  onFiltersChange({ ...filters, brand: e.target.value })
                }
              >
                <MenuItem value="">All Brands</MenuItem>
                {brands.map((brandName) => (
                  <MenuItem key={brandName} value={brandName}>
                    {brandName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Box>
              <Typography gutterBottom>
                Min Similarity: {Math.round(minSimilarity * 100)}%
              </Typography>
              <Slider
                value={minSimilarity}
                onChange={(e, value) =>
                  onFiltersChange({ ...filters, minSimilarity: value })
                }
                min={0}
                max={1}
                step={0.1}
                marks={[
                  { value: 0, label: '0%' },
                  { value: 0.5, label: '50%' },
                  { value: 1, label: '100%' },
                ]}
                valueLabelDisplay="auto"
                valueLabelFormat={(value) => `${Math.round(value * 100)}%`}
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Results</InputLabel>
              <Select
                value={limit}
                label="Results"
                onChange={(e) =>
                  onFiltersChange({ ...filters, limit: e.target.value })
                }
              >
                <MenuItem value={5}>5 results</MenuItem>
                <MenuItem value={10}>10 results</MenuItem>
                <MenuItem value={20}>20 results</MenuItem>
                <MenuItem value={50}>50 results</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      {/* Results Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          Search Results
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Found {results.length} similar products
          {category && (
            <Chip
              label={`Category: ${category}`}
              size="small"
              sx={{ ml: 1 }}
              onDelete={() => onFiltersChange({ ...filters, category: '' })}
            />
          )}
          {brand && (
            <Chip
              label={`Brand: ${brand}`}
              size="small"
              sx={{ ml: 1 }}
              onDelete={() => onFiltersChange({ ...filters, brand: '' })}
            />
          )}
        </Typography>
      </Box>

      {/* Results Grid */}
      {results.length === 0 ? (
        <Paper
          elevation={1}
          sx={{
            p: 4,
            textAlign: 'center',
            backgroundColor: 'grey.50',
          }}
        >
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No similar products found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try adjusting your filters or uploading a different image
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {results.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
              <ProductCard product={product} showSimilarity={true} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default SearchResults;
