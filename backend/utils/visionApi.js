const axios = require('axios');

class VisionAPI {
  constructor() {
    this.apiKey = process.env.GOOGLE_VISION_API_KEY;
    this.baseUrl = 'https://vision.googleapis.com/v1/images:annotate';
  }

  async extractImageFeatures(imageBuffer) {
    try {
      if (!this.apiKey) {
        throw new Error('Google Vision API key not configured');
      }

      const base64Image = imageBuffer.toString('base64');
      
      const requestBody = {
        requests: [
          {
            image: {
              content: base64Image
            },
            features: [
              {
                type: 'IMAGE_PROPERTIES',
                maxResults: 1
              },
              {
                type: 'LABEL_DETECTION',
                maxResults: 10
              },
              {
                type: 'OBJECT_LOCALIZATION',
                maxResults: 10
              }
            ]
          }
        ]
      };

      const response = await axios.post(
        `${this.baseUrl}?key=${this.apiKey}`,
        requestBody,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      return this.processVisionResponse(response.data);
    } catch (error) {
      console.error('Vision API error:', error.message);
      throw new Error('Failed to process image with Vision API');
    }
  }

  processVisionResponse(data) {
    const response = data.responses[0];
    if (!response) {
      throw new Error('No response from Vision API');
    }

    // Extract features for similarity matching
    const features = {
      labels: response.labelAnnotations?.map(label => ({
        description: label.description,
        score: label.score
      })) || [],
      objects: response.localizedObjectAnnotations?.map(obj => ({
        name: obj.name,
        score: obj.score
      })) || [],
      colors: response.imagePropertiesAnnotation?.dominantColors?.colors?.map(color => ({
        color: color.color,
        score: color.score
      })) || []
    };

    // Convert to feature vector for similarity matching
    return this.createFeatureVector(features);
  }

  createFeatureVector(features) {
    // Create a simple feature vector based on detected labels and objects
    // In a production system, you might use more sophisticated feature extraction
    const vector = new Array(100).fill(0);
    
    // Map labels to vector positions
    features.labels.forEach((label, index) => {
      if (index < 50) {
        vector[index] = label.score;
      }
    });

    // Map objects to vector positions
    features.objects.forEach((obj, index) => {
      if (index < 30) {
        vector[50 + index] = obj.score;
      }
    });

    // Map colors to vector positions
    features.colors.forEach((color, index) => {
      if (index < 20) {
        vector[80 + index] = color.score;
      }
    });

    return vector;
  }

  // Fallback method for when Vision API is not available
  createFallbackFeatures(imageBuffer) {
    // Simple fallback: create random features for demo purposes
    const features = new Array(100).fill(0);
    for (let i = 0; i < features.length; i++) {
      features[i] = Math.random();
    }
    return features;
  }
}

module.exports = new VisionAPI();
