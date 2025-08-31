const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

async function checkDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check a few products
    const products = await Product.find().limit(3);
    
    products.forEach(product => {
      console.log(`\nProduct: ${product.name}`);
      console.log(`Category: ${product.category}`);
      console.log(`Features length: ${product.imageFeatures.length}`);
      console.log(`First 5 features: [${product.imageFeatures.slice(0, 5).map(f => f.toFixed(3)).join(', ')}]`);
      console.log(`Features are random: ${product.imageFeatures.every(f => f >= 0 && f <= 1) ? 'Yes' : 'No'}`);
    });

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\nDatabase connection closed');
  }
}

checkDatabase();
