# Cloud Deployment Guide

## Prerequisites

- GitHub account
- MongoDB Atlas account (free tier available)
- Vercel/Netlify account (for frontend)
- Railway/Render account (for backend)

## Backend Deployment (Railway)

### Option 1: Using Railway CLI

1. **Install Railway CLI**
   ```bash
   npm i -g @railway/cli
   ```

2. **Login to Railway**
   ```bash
   railway login
   ```

3. **Create New Project**
   ```bash
   cd backend
   railway init
   ```

4. **Add MongoDB**
   ```bash
   railway add mongodb
   ```

5. **Set Environment Variables**
   ```bash
   railway variables set PORT=5000
   railway variables set NODE_ENV=production
   ```

6. **Deploy**
   ```bash
   railway up
   ```

### Option 2: Using Railway Dashboard

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Configure settings:
   - Root Directory: `backend`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
5. Add MongoDB service from Railway marketplace
6. Set environment variables in dashboard
7. Deploy!

## Backend Deployment (Render)

1. Go to [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - Name: `ford-recipe-api`
   - Root Directory: `backend`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Environment: `Node`
5. Add environment variables:
   ```
   PORT=5000
   MONGODB_URI=<your-mongodb-atlas-uri>
   NODE_ENV=production
   ```
6. Create Web Service

## MongoDB Atlas Setup

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create new cluster (free tier: M0)
4. Create database user
5. Whitelist IP: `0.0.0.0/0` (allow from anywhere)
6. Get connection string:
   ```
   mongodb+srv://username:password@cluster.xxxxx.mongodb.net/ford-recipes?retryWrites=true&w=majority
   ```
7. Replace in your environment variables

## Frontend Deployment (Vercel)

### Option 1: Using Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd frontend
   vercel
   ```

4. **Set Environment Variables**
   ```bash
   vercel env add VITE_API_URL production
   # Enter your backend API URL (e.g., https://your-app.railway.app/api)
   ```

5. **Deploy to Production**
   ```bash
   vercel --prod
   ```

### Option 2: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Configure:
   - Framework Preset: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Add environment variable:
   - `VITE_API_URL`: Your backend API URL
5. Deploy!

## Frontend Deployment (Netlify)

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub repository
4. Configure:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/dist`
5. Add environment variable:
   - `VITE_API_URL`: Your backend API URL
6. Deploy site

## Post-Deployment

### Update Backend CORS

Add your frontend URL to CORS whitelist in `backend/src/server.ts`:

```typescript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-frontend.vercel.app',
    'https://your-frontend.netlify.app'
  ]
}));
```

### Seed Database

After deployment, seed your production database:

```bash
# Update .env with production MongoDB URI
cd backend
npm run seed
```

### Test Deployment

1. Visit your frontend URL
2. Check that recipes load
3. Try creating a new recipe
4. Test favorite and rating features
5. Check browser console for errors

## Monitoring & Maintenance

### Railway
- View logs: `railway logs`
- Monitor metrics in dashboard
- Set up alerts for errors

### Vercel/Netlify
- Check deployment logs
- Monitor analytics
- Set up custom domain (optional)

### MongoDB Atlas
- Monitor database metrics
- Set up backup policy
- Review slow queries

## Troubleshooting

### Backend not connecting to MongoDB
- Check MongoDB Atlas IP whitelist
- Verify connection string format
- Check environment variables

### Frontend can't reach backend
- Verify CORS configuration
- Check API URL in frontend env
- Test API endpoint directly

### Build failures
- Check Node.js version (should be 18+)
- Verify all dependencies in package.json
- Review build logs for specific errors

## Cost Estimates

All services offer free tiers suitable for this project:

- **MongoDB Atlas**: Free tier (512 MB storage)
- **Railway**: Free tier ($5 credit/month)
- **Render**: Free tier (750 hours/month)
- **Vercel**: Free tier (unlimited projects)
- **Netlify**: Free tier (100 GB bandwidth)

Total monthly cost: **$0** (using free tiers)
