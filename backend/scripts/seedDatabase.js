const mongoose = require('mongoose');
const Product = require('../models/Product');
const { extractImageFeatures } = require('../utils/imageAnalysis');
const axios = require('axios');
require('dotenv').config();

// Sample product data with realistic product information
const sampleProducts = [
  // Electronics
  {
    name: "iPhone 15 Pro",
    description: "Latest iPhone with titanium design and advanced camera system",
    category: "electronics",
    price: 999,
    imageUrl: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
    brand: "Apple",
    rating: 4.8,
    availability: "in-stock",
    tags: ["smartphone", "camera", "premium", "titanium"]
  },
  {
    name: "Samsung Galaxy S24",
    description: "Powerful Android smartphone with AI features",
    category: "electronics",
    price: 799,
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    brand: "Samsung",
    rating: 4.6,
    availability: "in-stock",
    tags: ["smartphone", "android", "ai", "camera"]
  },
  {
    name: "MacBook Pro 16-inch",
    description: "Professional laptop with M3 chip for creators",
    category: "electronics",
    price: 2499,
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
    brand: "Apple",
    rating: 4.9,
    availability: "in-stock",
    tags: ["laptop", "professional", "m3", "creators"]
  },
  {
    name: "Dell XPS 13",
    description: "Ultrabook with stunning display and long battery life",
    category: "electronics",
    price: 1299,
    imageUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
    brand: "Dell",
    rating: 4.5,
    availability: "in-stock",
    tags: ["laptop", "ultrabook", "portable", "display"]
  },
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise canceling headphones",
    category: "electronics",
    price: 399,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    brand: "Sony",
    rating: 4.7,
    availability: "in-stock",
    tags: ["headphones", "noise-canceling", "wireless", "premium"]
  },
  {
    name: "AirPods Pro 2nd Gen",
    description: "Wireless earbuds with active noise cancellation",
    category: "electronics",
    price: 249,
    imageUrl: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400",
    brand: "Apple",
    rating: 4.6,
    availability: "in-stock",
    tags: ["earbuds", "wireless", "noise-canceling", "compact"]
  },
  {
    name: "iPad Pro 12.9-inch",
    description: "Professional tablet with M2 chip and Liquid Retina display",
    category: "electronics",
    price: 1099,
    imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
    brand: "Apple",
    rating: 4.8,
    availability: "in-stock",
    tags: ["tablet", "professional", "m2", "display"]
  },
  {
    name: "Samsung Galaxy Tab S9",
    description: "Premium Android tablet with S Pen included",
    category: "electronics",
    price: 799,
    imageUrl: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400",
    brand: "Samsung",
    rating: 4.5,
    availability: "in-stock",
    tags: ["tablet", "android", "s-pen", "premium"]
  },

  // Clothing
  {
    name: "Nike Air Max 270",
    description: "Comfortable running shoes with Max Air cushioning",
    category: "clothing",
    price: 150,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    brand: "Nike",
    rating: 4.4,
    availability: "in-stock",
    tags: ["shoes", "running", "comfortable", "athletic"]
  },
  {
    name: "Adidas Ultraboost 22",
    description: "High-performance running shoes with Boost technology",
    category: "clothing",
    price: 180,
    imageUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
    brand: "Adidas",
    rating: 4.6,
    availability: "in-stock",
    tags: ["shoes", "running", "boost", "performance"]
  },
  {
    name: "Levi's 501 Original Jeans",
    description: "Classic straight-fit jeans in authentic denim",
    category: "clothing",
    price: 89,
    imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
    brand: "Levi's",
    rating: 4.3,
    availability: "in-stock",
    tags: ["jeans", "denim", "classic", "straight-fit"]
  },
  {
    name: "Uniqlo Heattech T-Shirt",
    description: "Thermal base layer for cold weather comfort",
    category: "clothing",
    price: 19,
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    brand: "Uniqlo",
    rating: 4.2,
    availability: "in-stock",
    tags: ["t-shirt", "thermal", "base-layer", "comfort"]
  },
  {
    name: "Patagonia Down Sweater",
    description: "Lightweight insulated jacket for outdoor adventures",
    category: "clothing",
    price: 199,
    imageUrl: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400",
    brand: "Patagonia",
    rating: 4.7,
    availability: "in-stock",
    tags: ["jacket", "down", "outdoor", "insulated"]
  },
  {
    name: "North Face Nuptse Jacket",
    description: "Iconic puffer jacket with 700-fill down",
    category: "clothing",
    price: 229,
    imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400",
    brand: "The North Face",
    rating: 4.5,
    availability: "in-stock",
    tags: ["jacket", "puffer", "down", "warm"]
  },

  // Home
  {
    name: "Dyson V15 Detect Vacuum",
    description: "Cordless vacuum with laser dust detection",
    category: "home",
    price: 749,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    brand: "Dyson",
    rating: 4.6,
    availability: "in-stock",
    tags: ["vacuum", "cordless", "laser", "cleaning"]
  },
  {
    name: "Instant Pot Duo 7-in-1",
    description: "Electric pressure cooker with multiple cooking functions",
    category: "home",
    price: 99,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    brand: "Instant Pot",
    rating: 4.4,
    availability: "in-stock",
    tags: ["pressure-cooker", "electric", "multi-function", "cooking"]
  },
  {
    name: "Nespresso Vertuo Coffee Machine",
    description: "Premium coffee machine with capsule system",
    category: "home",
    price: 199,
    imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400",
    brand: "Nespresso",
    rating: 4.3,
    availability: "in-stock",
    tags: ["coffee", "machine", "capsule", "premium"]
  },
  {
    name: "Philips Hue Smart Bulbs",
    description: "WiFi-enabled LED bulbs with color control",
    category: "home",
    price: 49,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    brand: "Philips",
    rating: 4.2,
    availability: "in-stock",
    tags: ["smart-bulbs", "led", "wifi", "color-control"]
  },
  {
    name: "Roomba i7+ Robot Vacuum",
    description: "Self-emptying robot vacuum with smart mapping",
    category: "home",
    price: 599,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    brand: "iRobot",
    rating: 4.5,
    availability: "in-stock",
    tags: ["robot-vacuum", "self-emptying", "smart-mapping", "automation"]
  },

  // Sports
  {
    name: "Wilson Pro Staff Tennis Racket",
    description: "Professional tennis racket for advanced players",
    category: "sports",
    price: 249,
    imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400",
    brand: "Wilson",
    rating: 4.7,
    availability: "in-stock",
    tags: ["tennis", "racket", "professional", "advanced"]
  },
  {
    name: "Callaway Mavrik Driver",
    description: "Golf driver with AI-designed face for maximum distance",
    category: "sports",
    price: 399,
    imageUrl: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=400",
    brand: "Callaway",
    rating: 4.6,
    availability: "in-stock",
    tags: ["golf", "driver", "ai-designed", "distance"]
  },
  {
    name: "Yoga Mat Premium",
    description: "Non-slip yoga mat with carrying strap",
    category: "sports",
    price: 39,
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400",
    brand: "Liforme",
    rating: 4.4,
    availability: "in-stock",
    tags: ["yoga", "mat", "non-slip", "premium"]
  },
  {
    name: "Peloton Bike+",
    description: "Connected fitness bike with rotating screen",
    category: "sports",
    price: 2495,
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
    brand: "Peloton",
    rating: 4.8,
    availability: "in-stock",
    tags: ["bike", "fitness", "connected", "screen"]
  },

  // Books
  {
    name: "Atomic Habits",
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones",
    category: "books",
    price: 16,
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
    brand: "Avery",
    rating: 4.8,
    availability: "in-stock",
    tags: ["self-help", "habits", "productivity", "psychology"]
  },
  {
    name: "The Psychology of Money",
    description: "Timeless lessons on wealth, greed, and happiness",
    category: "books",
    price: 18,
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400",
    brand: "Harriman House",
    rating: 4.7,
    availability: "in-stock",
    tags: ["finance", "psychology", "money", "wealth"]
  },
  {
    name: "Sapiens",
    description: "A Brief History of Humankind",
    category: "books",
    price: 20,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    brand: "Harper",
    rating: 4.6,
    availability: "in-stock",
    tags: ["history", "anthropology", "humanity", "evolution"]
  },

  // Beauty
  {
    name: "La Mer Moisturizing Cream",
    description: "Luxury face cream with sea kelp bioferment",
    category: "beauty",
    price: 195,
    imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400",
    brand: "La Mer",
    rating: 4.5,
    availability: "in-stock",
    tags: ["moisturizer", "luxury", "anti-aging", "premium"]
  },
  {
    name: "SK-II Facial Treatment Essence",
    description: "Iconic essence with Pitera for radiant skin",
    category: "beauty",
    price: 179,
    imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400",
    brand: "SK-II",
    rating: 4.4,
    availability: "in-stock",
    tags: ["essence", "pitera", "radiant", "skincare"]
  },
  {
    name: "Chanel No. 5 Perfume",
    description: "Timeless floral fragrance for women",
    category: "beauty",
    price: 125,
    imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400",
    brand: "Chanel",
    rating: 4.3,
    availability: "in-stock",
    tags: ["perfume", "floral", "timeless", "luxury"]
  },

  // Automotive
  {
    name: "Tesla Model 3",
    description: "Electric sedan with autopilot capabilities",
    category: "automotive",
    price: 39990,
    imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400",
    brand: "Tesla",
    rating: 4.7,
    availability: "in-stock",
    tags: ["electric", "sedan", "autopilot", "sustainable"]
  },
  {
    name: "BMW iX Electric SUV",
    description: "Luxury electric SUV with advanced technology",
    category: "automotive",
    price: 83900,
    imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400",
    brand: "BMW",
    rating: 4.6,
    availability: "in-stock",
    tags: ["electric", "suv", "luxury", "technology"]
  },

  // Toys
  {
    name: "LEGO Creator Expert Carousel",
    description: "Detailed building set with working carousel mechanism",
    category: "toys",
    price: 199,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    brand: "LEGO",
    rating: 4.8,
    availability: "in-stock",
    tags: ["lego", "building", "carousel", "detailed"]
  },
  {
    name: "Nintendo Switch OLED",
    description: "Gaming console with vibrant OLED screen",
    category: "toys",
    price: 349,
    imageUrl: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400",
    brand: "Nintendo",
    rating: 4.7,
    availability: "in-stock",
    tags: ["gaming", "console", "oled", "portable"]
  }
];

// Function to extract real features from product images
async function extractProductFeatures(imageUrl) {
  try {
    console.log(`Extracting features from: ${imageUrl}`);
    
    // Download image
    const response = await axios.get(imageUrl, {
      responseType: 'arraybuffer',
      timeout: 15000,
      headers: {
        'User-Agent': 'Visual-Product-Matcher/1.0'
      }
    });

    const imageBuffer = Buffer.from(response.data);
    
    // Extract real features using our image analysis
    const features = await extractImageFeatures(imageBuffer);
    console.log(`✓ Extracted ${features.length} features`);
    
    // Verify features are not random
    if (features.length === 100 && features.every(f => f >= 0 && f <= 1)) {
      return features;
    } else {
      throw new Error('Invalid features generated');
    }
    
  } catch (error) {
    console.error(`❌ Failed to extract features from ${imageUrl}:`, error.message);
    // Don't use fallback - force real features
    throw new Error(`Image analysis failed for ${imageUrl}`);
  }
}

// Fallback function for random features
function generateRandomFeatures() {
  const features = new Array(100).fill(0);
  for (let i = 0; i < features.length; i++) {
    features[i] = Math.random();
  }
  return features;
}

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/visual-product-matcher');
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Extract real features from each product image
    console.log('\nExtracting real image features...');
    const productsWithFeatures = [];
    
    for (const product of sampleProducts) {
      const features = await extractProductFeatures(product.imageUrl);
      productsWithFeatures.push({
        ...product,
        imageFeatures: features
      });
    }

    // Insert sample products
    await Product.insertMany(productsWithFeatures);
    console.log(`Successfully seeded ${productsWithFeatures.length} products`);

    // Display summary
    const categories = await Product.distinct('category');
    const brands = await Product.distinct('brand');
    
    console.log('\nDatabase seeded successfully!');
    console.log(`Categories: ${categories.join(', ')}`);
    console.log(`Brands: ${brands.join(', ')}`);
    console.log(`Total products: ${productsWithFeatures.length}`);

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the seeding function
seedDatabase();
