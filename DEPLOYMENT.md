# Deployment Guide

This guide covers deploying the Visual Product Matcher application to various hosting platforms.

## Prerequisites

- Node.js 16+ installed
- MongoDB database (MongoDB Atlas recommended for production)
- Google Vision API key (optional, fallback features will be used if not available)

## Environment Variables

### Backend (.env)
```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/visual-product-matcher

# Google Vision API (optional)
GOOGLE_VISION_API_KEY=your_google_vision_api_key_here

# Server
PORT=5000
NODE_ENV=production

# CORS
CLIENT_URL=https://your-frontend-domain.com
```

### Frontend (.env)
```env
REACT_APP_API_URL=https://your-backend-domain.com/api
```

## Deployment Options

### Option 1: Vercel (Frontend) + Railway (Backend)

#### Frontend on Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set build command: `cd frontend && npm run build`
4. Set output directory: `frontend/build`
5. Add environment variable: `REACT_APP_API_URL`

#### Backend on Railway
1. Connect your GitHub repository to Railway
2. Set root directory to `backend`
3. Add environment variables from the backend .env file
4. Railway will automatically detect the Node.js app and deploy

### Option 2: Netlify (Frontend) + Heroku (Backend)

#### Frontend on Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `cd frontend && npm run build`
3. Set publish directory: `frontend/build`
4. Add environment variable: `REACT_APP_API_URL`

#### Backend on Heroku
1. Create a new Heroku app
2. Connect your GitHub repository
3. Set buildpacks: `heroku/nodejs`
4. Add environment variables in Heroku dashboard
5. Deploy from the main branch

### Option 3: Full Stack on Railway

1. Create a new Railway project
2. Add two services:
   - Frontend service (root: `frontend`)
   - Backend service (root: `backend`)
3. Configure environment variables for both services
4. Set up custom domains if needed

## Database Setup

### MongoDB Atlas (Recommended)
1. Create a free MongoDB Atlas account
2. Create a new cluster
3. Create a database user
4. Whitelist your deployment IP addresses
5. Get the connection string and add it to your environment variables

### Local MongoDB (Development only)
```bash
# Install MongoDB locally
# Start MongoDB service
# Use connection string: mongodb://localhost:27017/visual-product-matcher
```

## Seeding the Database

After deployment, seed the database with sample products:

```bash
# SSH into your backend server or use Railway/Heroku CLI
cd backend
npm run seed
```

## Google Vision API Setup (Optional)

1. Go to Google Cloud Console
2. Enable the Vision API
3. Create credentials (API key)
4. Restrict the API key to Vision API only
5. Add the key to your environment variables

## SSL/HTTPS

Most hosting platforms provide SSL certificates automatically:
- Vercel: Automatic HTTPS
- Netlify: Automatic HTTPS
- Railway: Automatic HTTPS
- Heroku: Automatic HTTPS for custom domains

## Custom Domains

### Vercel
1. Go to your project settings
2. Add your domain in the "Domains" section
3. Update DNS records as instructed

### Railway
1. Go to your service settings
2. Add custom domain
3. Update DNS records

## Monitoring and Logs

### Railway
- Built-in logging and monitoring
- Health checks available at `/api/health`

### Heroku
- Use Heroku logs: `heroku logs --tail`
- Add monitoring add-ons if needed

### Vercel
- Built-in analytics and monitoring
- Function logs available in dashboard

## Performance Optimization

### Frontend
- Enable gzip compression
- Use CDN for static assets
- Implement lazy loading for images
- Optimize bundle size

### Backend
- Enable compression middleware
- Implement caching for frequently accessed data
- Use connection pooling for MongoDB
- Add rate limiting

## Security Considerations

1. **Environment Variables**: Never commit .env files
2. **CORS**: Configure CORS properly for production
3. **Rate Limiting**: Implement rate limiting on API endpoints
4. **Input Validation**: Validate all user inputs
5. **File Upload**: Limit file sizes and types
6. **API Keys**: Restrict API keys to specific services

## Troubleshooting

### Common Issues

1. **CORS Errors**: Check CLIENT_URL environment variable
2. **Database Connection**: Verify MONGODB_URI is correct
3. **Build Failures**: Check Node.js version compatibility
4. **Image Upload Issues**: Verify file size limits and formats

### Health Checks

Test your deployment:
- Frontend: Visit your domain
- Backend: Visit `https://your-backend-domain.com/api/health`
- Database: Check if products are loading

## Scaling Considerations

### Database
- Use MongoDB Atlas for automatic scaling
- Implement database indexing for better performance
- Consider read replicas for high traffic

### Backend
- Use PM2 for process management
- Implement horizontal scaling with load balancers
- Add Redis for session storage and caching

### Frontend
- Use CDN for static assets
- Implement service workers for offline functionality
- Consider server-side rendering for better SEO

## Cost Optimization

### Free Tiers
- Vercel: 100GB bandwidth/month
- Netlify: 100GB bandwidth/month
- Railway: $5 credit/month
- Heroku: 550-1000 dyno hours/month
- MongoDB Atlas: 512MB storage

### Paid Plans
- Consider paid plans for production applications
- Monitor usage and optimize accordingly
- Use caching to reduce API calls
