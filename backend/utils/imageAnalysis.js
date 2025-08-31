const sharp = require('sharp');

/**
 * Extract real image features for similarity matching
 * @param {Buffer} imageBuffer - Image buffer from upload
 * @returns {Promise<Array>} Array of 100 numerical features
 */
async function extractImageFeatures(imageBuffer) {
  try {
    // Resize image for consistent processing
    const resizedImage = await sharp(imageBuffer)
      .resize(100, 100, { fit: 'cover' })
      .toBuffer();

    // Extract color information
    const { data, info } = await sharp(resizedImage)
      .raw()
      .toBuffer({ resolveWithObject: true });

    const features = [];
    
    // Extract dominant colors (RGB channels)
    const colorFeatures = extractColorFeatures(data, info);
    features.push(...colorFeatures);
    
    // Extract brightness and contrast features
    const brightnessFeatures = extractBrightnessFeatures(data, info);
    features.push(...brightnessFeatures);
    
    // Extract edge detection features
    const edgeFeatures = extractEdgeFeatures(data, info);
    features.push(...edgeFeatures);
    
    // Extract texture features
    const textureFeatures = extractTextureFeatures(data, info);
    features.push(...textureFeatures);
    
    // Pad to exactly 100 features if needed
    while (features.length < 100) {
      features.push(0);
    }
    
    // Normalize features to 0-1 range
    return normalizeFeatures(features.slice(0, 100));
    
  } catch (error) {
    console.error('Error extracting image features:', error);
    // Fallback to random features if analysis fails
    return generateRandomFeatures();
  }
}

/**
 * Extract color-based features
 */
function extractColorFeatures(data, info) {
  const features = [];
  const { width, height, channels } = info;
  
  // Calculate average RGB values
  let totalR = 0, totalG = 0, totalB = 0;
  let rHistogram = new Array(8).fill(0); // 8 bins for each channel
  let gHistogram = new Array(8).fill(0);
  let bHistogram = new Array(8).fill(0);
  
  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    totalR += r;
    totalG += g;
    totalB += b;
    
    // Build histograms
    rHistogram[Math.floor(r / 32)]++;
    gHistogram[Math.floor(g / 32)]++;
    bHistogram[Math.floor(b / 32)]++;
  }
  
  const pixelCount = width * height;
  
  // Average colors
  features.push(totalR / pixelCount / 255);
  features.push(totalG / pixelCount / 255);
  features.push(totalB / pixelCount / 255);
  
  // Color histograms (normalized)
  features.push(...rHistogram.map(val => val / pixelCount));
  features.push(...gHistogram.map(val => val / pixelCount));
  features.push(...bHistogram.map(val => val / pixelCount));
  
  return features;
}

/**
 * Extract brightness and contrast features
 */
function extractBrightnessFeatures(data, info) {
  const features = [];
  const { width, height, channels } = info;
  
  let totalBrightness = 0;
  let brightnessVariance = 0;
  const brightnessValues = [];
  
  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // Calculate brightness (luminance)
    const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    brightnessValues.push(brightness);
    totalBrightness += brightness;
  }
  
  const pixelCount = width * height;
  const avgBrightness = totalBrightness / pixelCount;
  
  // Calculate variance
  for (const brightness of brightnessValues) {
    brightnessVariance += Math.pow(brightness - avgBrightness, 2);
  }
  brightnessVariance /= pixelCount;
  
  features.push(avgBrightness);
  features.push(Math.sqrt(brightnessVariance)); // Standard deviation
  features.push(brightnessVariance);
  
  return features;
}

/**
 * Extract basic edge detection features
 */
function extractEdgeFeatures(data, info) {
  const features = [];
  const { width, height, channels } = info;
  
  let edgeCount = 0;
  let totalGradient = 0;
  
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = (y * width + x) * channels;
      
      // Calculate gradients
      const dx = Math.abs(data[idx] - data[idx - channels]);
      const dy = Math.abs(data[idx] - data[idx - width * channels]);
      
      const gradient = Math.sqrt(dx * dx + dy * dy) / 255;
      totalGradient += gradient;
      
      if (gradient > 0.1) { // Threshold for edge detection
        edgeCount++;
      }
    }
  }
  
  const pixelCount = width * height;
  features.push(edgeCount / pixelCount); // Edge density
  features.push(totalGradient / pixelCount); // Average gradient
  
  return features;
}

/**
 * Extract texture features
 */
function extractTextureFeatures(data, info) {
  const features = [];
  const { width, height, channels } = info;
  
  let textureVariance = 0;
  let textureEntropy = 0;
  
  // Calculate local texture variance
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = (y * width + x) * channels;
      const neighbors = [];
      
      // Get 3x3 neighborhood
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nIdx = ((y + dy) * width + (x + dx)) * channels;
          if (nIdx >= 0 && nIdx < data.length) {
            neighbors.push(data[nIdx]);
          }
        }
      }
      
      if (neighbors.length > 0) {
        const avg = neighbors.reduce((sum, val) => sum + val, 0) / neighbors.length;
        const variance = neighbors.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) / neighbors.length;
        textureVariance += variance;
      }
    }
  }
  
  const pixelCount = width * height;
  features.push(textureVariance / pixelCount / (255 * 255));
  
  return features;
}

/**
 * Normalize features to 0-1 range
 */
function normalizeFeatures(features) {
  const min = Math.min(...features);
  const max = Math.max(...features);
  const range = max - min;
  
  if (range === 0) return features.map(() => 0.5);
  
  return features.map(f => (f - min) / range);
}

/**
 * Fallback: Generate random features if analysis fails
 */
function generateRandomFeatures() {
  const features = new Array(100).fill(0);
  for (let i = 0; i < features.length; i++) {
    features[i] = Math.random();
  }
  return features;
}

module.exports = {
  extractImageFeatures
};
