const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { findSimilarProducts } = require('../utils/similarity');

// POST /api/search - Search for similar products
router.post('/', async (req, res) => {
  try {
    const { features, limit = 10, minSimilarity = 0.1, category, brand } = req.body;

    if (!features || !Array.isArray(features)) {
      return res.status(400).json({ error: 'Features array is required' });
    }

    // Build filter for products
    const filter = {};
    if (category) filter.category = category;
    if (brand) filter.brand = new RegExp(brand, 'i');

    // Get all products (with features) that match the filter
    const products = await Product.find(filter);

    if (products.length === 0) {
      return res.json({
        results: [],
        total: 0,
        message: 'No products found matching the criteria'
      });
    }

    // Find similar products
    const similarProducts = findSimilarProducts(
      features,
      products,
      parseInt(limit),
      parseFloat(minSimilarity)
    );

    // Format results
    const results = similarProducts.map(product => ({
      _id: product._id,
      name: product.name,
      description: product.description,
      category: product.category,
      price: product.price,
      imageUrl: product.imageUrl,
      brand: product.brand,
      rating: product.rating,
      availability: product.availability,
      tags: product.tags,
      similarity: Math.round(product.similarity * 100) / 100 // Round to 2 decimal places
    }));

    res.json({
      results,
      total: results.length,
      query: {
        limit: parseInt(limit),
        minSimilarity: parseFloat(minSimilarity),
        category,
        brand
      }
    });

  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ 
      error: 'Search failed',
      message: error.message 
    });
  }
});

// GET /api/search/suggestions - Get search suggestions
router.get('/suggestions', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || q.length < 2) {
      return res.json({ suggestions: [] });
    }

    const suggestions = await Product.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { tags: { $regex: q, $options: 'i' } }
      ]
    })
    .select('name category brand')
    .limit(10);

    res.json({ suggestions });
  } catch (error) {
    console.error('Suggestions error:', error);
    res.status(500).json({ error: 'Failed to get suggestions' });
  }
});

module.exports = router;
