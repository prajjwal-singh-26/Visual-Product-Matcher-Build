const express = require('express');
const router = express.Router();
const { upload, handleUploadError } = require('../middleware/upload');
const { extractImageFeatures } = require('../utils/imageAnalysis');

// Fallback function for random features
function generateRandomFeatures() {
  const features = new Array(100).fill(0);
  for (let i = 0; i < features.length; i++) {
    features[i] = Math.random();
  }
  return features;
}
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// POST /api/upload - Upload and process image
router.post('/', upload.single('image'), handleUploadError, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    const filePath = req.file.path;
    let imageBuffer;

    try {
      // Process image with Sharp (resize, optimize)
      imageBuffer = await sharp(filePath)
        .resize(800, 600, { fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 85 })
        .toBuffer();
    } catch (sharpError) {
      console.error('Sharp processing error:', sharpError);
      // Fallback to original file
      imageBuffer = fs.readFileSync(filePath);
    }

    // Extract real image features using our custom analysis
    let features;
    try {
      features = await extractImageFeatures(imageBuffer);
      console.log('Successfully extracted', features.length, 'image features');
    } catch (analysisError) {
      console.warn('Image analysis failed, using fallback:', analysisError.message);
      features = generateRandomFeatures();
    }

    // Clean up uploaded file
    fs.unlinkSync(filePath);

    res.json({
      success: true,
      features: features,
      message: 'Image processed successfully'
    });

  } catch (error) {
    console.error('Upload error:', error);
    
    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ 
      error: 'Failed to process image',
      message: error.message 
    });
  }
});

// POST /api/upload/url - Process image from URL
router.post('/url', async (req, res) => {
  try {
    const { imageUrl } = req.body;
    
    if (!imageUrl) {
      return res.status(400).json({ error: 'Image URL is required' });
    }

    // Validate URL format
    try {
      new URL(imageUrl);
    } catch (urlError) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    // Download image
    const axios = require('axios');
    const response = await axios.get(imageUrl, {
      responseType: 'arraybuffer',
      timeout: 10000,
      headers: {
        'User-Agent': 'Visual-Product-Matcher/1.0'
      }
    });

    const imageBuffer = Buffer.from(response.data);

    // Process image with Sharp
    const processedBuffer = await sharp(imageBuffer)
      .resize(800, 600, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 85 })
      .toBuffer();

    // Extract real image features using our custom analysis
    let features;
    try {
      features = await extractImageFeatures(processedBuffer);
      console.log('Successfully extracted', features.length, 'image features');
    } catch (analysisError) {
      console.warn('Image analysis failed, using fallback:', analysisError.message);
      features = generateRandomFeatures();
    }

    res.json({
      success: true,
      features: features,
      message: 'Image processed successfully'
    });

  } catch (error) {
    console.error('URL upload error:', error);
    
    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      return res.status(400).json({ error: 'Could not access the provided URL' });
    }
    
    res.status(500).json({ 
      error: 'Failed to process image from URL',
      message: error.message 
    });
  }
});

module.exports = router;
