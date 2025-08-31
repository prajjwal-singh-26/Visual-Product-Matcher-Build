# Visual Product Matcher

A web application that helps users find visually similar products based on uploaded images using the MERN stack.

## Features

- **Image Upload**: Support both file upload and image URL input
- **Visual Search**: Find similar products using AI-powered image recognition
- **Product Database**: 50+ products with images and metadata
- **Search Interface**: View uploaded images and similar products with filtering
- **Mobile Responsive**: Optimized for all device sizes
- **Real-time Results**: Fast similarity matching with loading states

## Tech Stack

- **Frontend**: React.js, Material-UI, Axios
- **Backend**: Node.js, Express.js, MongoDB
- **AI/ML**: Google Vision API (free tier)
- **Image Processing**: Multer, Sharp
- **Database**: MongoDB with Mongoose

## Project Structure

```
visual-product-matcher/
├── backend/                 # Express.js API server
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── controllers/        # Business logic
│   ├── utils/              # Utility functions
│   └── data/               # Sample product data
├── frontend/               # React.js client
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── utils/          # Utility functions
│   │   └── styles/         # CSS styles
│   └── public/
└── README.md
```

## Quick Start

1. **Install dependencies**:
   ```bash
   npm run install-all
   ```

2. **Set up environment variables**:
   - Copy `backend/.env.example` to `backend/.env`
   - Add your MongoDB connection string and Google Vision API key

3. **Run the application**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

- `POST /api/upload` - Upload image file
- `POST /api/search` - Search similar products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID

## Approach

The application uses Google Vision API for image feature extraction and cosine similarity for matching. Products are stored in MongoDB with pre-computed feature vectors for fast similarity searches. The React frontend provides an intuitive interface for image upload and result visualization.

### Technical Implementation

1. **Image Processing**: Uses Google Vision API to extract visual features from uploaded images
2. **Similarity Matching**: Implements cosine similarity algorithm to find visually similar products
3. **Database Design**: MongoDB with pre-computed feature vectors for fast similarity searches
4. **Frontend**: React with Material-UI for responsive, modern interface
5. **API Design**: RESTful API with proper error handling and validation

### Key Features

- **Dual Upload Methods**: File upload and URL input support
- **Real-time Processing**: Fast image analysis and similarity matching
- **Advanced Filtering**: Category, brand, and similarity score filtering
- **Mobile Responsive**: Optimized for all device sizes
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Smooth user experience with loading indicators

## API Documentation

### Endpoints

#### Products
- `GET /api/products` - Get all products with filtering
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories/list` - Get categories
- `GET /api/products/brands/list` - Get brands

#### Upload
- `POST /api/upload` - Upload image file
- `POST /api/upload/url` - Process image from URL

#### Search
- `POST /api/search` - Search similar products
- `GET /api/search/suggestions` - Get search suggestions

#### Health
- `GET /api/health` - Health check

### Request/Response Examples

#### Upload Image
```bash
POST /api/upload
Content-Type: multipart/form-data

# Form data with 'image' field
```

Response:
```json
{
  "success": true,
  "features": [0.1, 0.2, 0.3, ...],
  "message": "Image processed successfully"
}
```

#### Search Similar Products
```bash
POST /api/search
Content-Type: application/json

{
  "features": [0.1, 0.2, 0.3, ...],
  "limit": 10,
  "minSimilarity": 0.1,
  "category": "electronics"
}
```

Response:
```json
{
  "results": [
    {
      "_id": "...",
      "name": "iPhone 15 Pro",
      "price": 999,
      "similarity": 0.85,
      ...
    }
  ],
  "total": 5
}
```

## Development

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd visual-product-matcher
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   # Backend
   cp backend/env.example backend/.env
   # Edit backend/.env with your values
   
   # Frontend
   cp frontend/.env.example frontend/.env
   # Edit frontend/.env with your values
   ```

4. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

5. **Seed the database**
   ```bash
   cd backend
   npm run seed
   ```

6. **Start the development servers**
   ```bash
   npm run dev
   ```

### Environment Variables

#### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/visual-product-matcher
GOOGLE_VISION_API_KEY=your_api_key_here
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Testing

### Manual Testing
1. Upload various image types (JPEG, PNG, GIF, WebP)
2. Test URL input with different image URLs
3. Verify similarity results make sense
4. Test filtering functionality
5. Check mobile responsiveness

### API Testing
Use tools like Postman or curl to test API endpoints:

```bash
# Health check
curl http://localhost:5000/api/health

# Get products
curl http://localhost:5000/api/products

# Search (requires features from upload)
curl -X POST http://localhost:5000/api/search \
  -H "Content-Type: application/json" \
  -d '{"features": [0.1, 0.2, 0.3], "limit": 5}'
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy Options

1. **Vercel + Railway**: Frontend on Vercel, Backend on Railway
2. **Netlify + Heroku**: Frontend on Netlify, Backend on Heroku
3. **Full Stack on Railway**: Both frontend and backend on Railway

## Performance Considerations

- **Image Processing**: Optimized with Sharp for resizing and compression
- **Database**: Indexed fields for fast queries
- **Caching**: React Query for client-side caching
- **Compression**: Gzip compression enabled
- **Rate Limiting**: API rate limiting implemented

## Security Features

- **Input Validation**: All inputs validated and sanitized
- **File Upload Security**: File type and size validation
- **CORS Configuration**: Proper CORS setup
- **Rate Limiting**: Protection against abuse
- **Error Handling**: Secure error messages

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
1. Check the troubleshooting section in DEPLOYMENT.md
2. Review the API documentation
3. Create an issue in the repository
