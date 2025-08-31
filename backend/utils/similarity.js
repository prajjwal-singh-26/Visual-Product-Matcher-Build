// Utility functions for calculating similarity between feature vectors

/**
 * Calculate cosine similarity between two feature vectors
 * @param {Array} vectorA - First feature vector
 * @param {Array} vectorB - Second feature vector
 * @returns {number} Similarity score between 0 and 1
 */
function cosineSimilarity(vectorA, vectorB) {
  if (vectorA.length !== vectorB.length) {
    throw new Error('Vectors must have the same length');
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vectorA.length; i++) {
    dotProduct += vectorA[i] * vectorB[i];
    normA += vectorA[i] * vectorA[i];
    normB += vectorB[i] * vectorB[i];
  }

  normA = Math.sqrt(normA);
  normB = Math.sqrt(normB);

  if (normA === 0 || normB === 0) {
    return 0;
  }

  return dotProduct / (normA * normB);
}

/**
 * Calculate Euclidean distance between two feature vectors
 * @param {Array} vectorA - First feature vector
 * @param {Array} vectorB - Second feature vector
 * @returns {number} Distance (lower is more similar)
 */
function euclideanDistance(vectorA, vectorB) {
  if (vectorA.length !== vectorB.length) {
    throw new Error('Vectors must have the same length');
  }

  let sum = 0;
  for (let i = 0; i < vectorA.length; i++) {
    const diff = vectorA[i] - vectorB[i];
    sum += diff * diff;
  }

  return Math.sqrt(sum);
}

/**
 * Find similar products based on feature vector similarity
 * @param {Array} queryVector - Query image feature vector
 * @param {Array} products - Array of products with imageFeatures
 * @param {number} limit - Maximum number of results to return
 * @param {number} minSimilarity - Minimum similarity threshold
 * @returns {Array} Array of similar products with similarity scores
 */
function findSimilarProducts(queryVector, products, limit = 10, minSimilarity = 0.1) {
  console.log(`Finding similar products for query vector with ${queryVector.length} features`);
  console.log(`Query vector sample: [${queryVector.slice(0, 5).map(f => f.toFixed(3)).join(', ')}...]`);
  
  const similarities = products.map(product => {
    try {
      if (!product.imageFeatures || !Array.isArray(product.imageFeatures)) {
        console.warn(`Product ${product._id} missing imageFeatures`);
        return {
          ...product.toObject(),
          similarity: 0
        };
      }
      
      const similarity = cosineSimilarity(queryVector, product.imageFeatures);
      return {
        ...product.toObject(),
        similarity: similarity
      };
    } catch (error) {
      console.error(`Error calculating similarity for product ${product._id}:`, error);
      return {
        ...product.toObject(),
        similarity: 0
      };
    }
  });

  // Filter by minimum similarity and sort by similarity score
  return similarities
    .filter(item => item.similarity >= minSimilarity)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);
}

/**
 * Normalize feature vector to unit length
 * @param {Array} vector - Feature vector to normalize
 * @returns {Array} Normalized feature vector
 */
function normalizeVector(vector) {
  const magnitude = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
  if (magnitude === 0) return vector;
  return vector.map(val => val / magnitude);
}

module.exports = {
  cosineSimilarity,
  euclideanDistance,
  findSimilarProducts,
  normalizeVector
};
