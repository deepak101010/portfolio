# 🚀 Deployment Guide

This guide covers deployment options for both the frontend and backend of the Deepak Keshri Portfolio website.

## 📋 Pre-deployment Checklist

- [ ] Code is tested and working locally
- [ ] Environment variables are configured
- [ ] Database is set up (MongoDB Atlas recommended)
- [ ] All dependencies are installed and up to date
- [ ] Build process works without errors

## 🌐 Frontend Deployment

### Option 1: Vercel (Recommended)

Vercel provides excellent React.js hosting with automatic deployments from Git.

#### Steps:

1. **Prepare the frontend build**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Vercel**
   - Sign up at [vercel.com](https://vercel.com)
   - Connect your GitHub repository
   - Import the project
   - Configure settings:
     - Framework: Create React App
     - Root Directory: `frontend`
     - Build Command: `npm run build`
     - Output Directory: `build`
     - Install Command: `npm install`

3. **Set Environment Variables**
   In Vercel Dashboard → Settings → Environment Variables:
   ```
   REACT_APP_API_URL=https://your-backend-domain.com/api
   ```

4. **Deploy**
   - Push to your main branch
   - Vercel will automatically deploy

#### Custom Domain (Optional)
- Add your custom domain in Vercel Dashboard → Settings → Domains

### Option 2: Netlify

1. **Build locally**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop the `build` folder to Netlify
   - Or connect via Git repository

3. **Configure Environment Variables**
   ```
   REACT_APP_API_URL=https://your-backend-domain.com/api
   ```

### Option 3: AWS S3 + CloudFront

1. **Build the application**
   ```bash
   cd frontend
   npm run build
   ```

2. **Upload to S3**
   - Create an S3 bucket
   - Enable static website hosting
   - Upload the `build` folder contents

3. **Configure CloudFront**
   - Create a CloudFront distribution
   - Point to your S3 bucket
   - Configure for SPA (Single Page Application)

## 🖥️ Backend Deployment

### Option 1: Railway (Recommended)

Railway provides easy deployment with automatic HTTPS and database integration.

#### Steps:

1. **Prepare the backend**
   ```bash
   cd backend
   npm run build
   ```

2. **Deploy to Railway**
   - Sign up at [railway.app](https://railway.app)
   - Create new project from GitHub
   - Select your repository
   - Configure settings:
     - Root Directory: `backend`
     - Build Command: `npm run build`
     - Start Command: `npm start`

3. **Set Environment Variables**
   ```env
   NODE_ENV=production
   PORT=8080
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/deepak-portfolio
   FRONTEND_URL=https://your-frontend-domain.vercel.app
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   CONTACT_RATE_LIMIT_WINDOW_MS=3600000
   CONTACT_RATE_LIMIT_MAX_REQUESTS=5
   ```

4. **Deploy**
   - Push to your repository
   - Railway will automatically deploy

### Option 2: Render

1. **Connect Repository**
   - Sign up at [render.com](https://render.com)
   - Connect your GitHub repository
   - Create a new Web Service

2. **Configure Settings**
   - Runtime: Node
   - Build Command: `cd backend && npm install && npm run build`
   - Start Command: `cd backend && npm start`

3. **Set Environment Variables**
   (Same as Railway above)

### Option 3: Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login and Create App**
   ```bash
   heroku login
   heroku create your-portfolio-api
   ```

3. **Configure for Subdirectory**
   Create `package.json` in root:
   ```json
   {
     "name": "deepak-portfolio",
     "scripts": {
       "build": "cd backend && npm install && npm run build",
       "start": "cd backend && npm start",
       "heroku-postbuild": "npm run build"
     }
   }
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your-mongodb-atlas-uri
   heroku config:set FRONTEND_URL=your-frontend-domain
   ```

5. **Deploy**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

## 🗃️ Database Setup (MongoDB Atlas)

### Steps:

1. **Create MongoDB Atlas Account**
   - Sign up at [mongodb.com/atlas](https://www.mongodb.com/atlas)
   - Create a free cluster

2. **Configure Database**
   - Choose a region close to your users
   - Create a database user
   - Set up database access rules

3. **Get Connection String**
   - Go to Connect → Connect your application
   - Copy the connection string
   - Replace `<password>` and `<dbname>`

4. **Configure IP Whitelist**
   - Add your deployment platform IPs
   - Or use `0.0.0.0/0` for global access (less secure)

Example connection string:
```
mongodb+srv://username:password@cluster0.mongodb.net/deepak-portfolio?retryWrites=true&w=majority
```

## 🔧 Environment Variables Summary

### Frontend
```env
# Production
REACT_APP_API_URL=https://your-backend-domain.com/api

# Development
REACT_APP_API_URL=http://localhost:5000/api
```

### Backend
```env
# Production
NODE_ENV=production
PORT=8080
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/deepak-portfolio
FRONTEND_URL=https://your-frontend-domain.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
CONTACT_RATE_LIMIT_WINDOW_MS=3600000
CONTACT_RATE_LIMIT_MAX_REQUESTS=5

# Development
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/deepak-portfolio
FRONTEND_URL=http://localhost:3000
```

## 🔍 Testing Deployment

### Frontend Testing
1. Visit your deployed frontend URL
2. Check all sections load correctly
3. Test responsive design on different devices
4. Verify animations work properly

### Backend Testing
1. Test API endpoints:
   ```bash
   curl https://your-backend-domain.com/api/health
   ```

2. Test contact form submission
3. Check rate limiting works
4. Monitor logs for errors

### Integration Testing
1. Submit a message through the contact form
2. Verify it reaches your MongoDB database
3. Check all API calls work from frontend

## 🛡️ Security Considerations

### Frontend
- Use HTTPS only
- Configure proper CORS settings
- Sanitize any user inputs
- Use environment variables for API URLs

### Backend
- Use HTTPS only
- Keep dependencies updated
- Use strong MongoDB credentials
- Configure proper CORS origins
- Implement rate limiting
- Use helmet for security headers
- Monitor for suspicious activity

## 📊 Monitoring & Analytics

### Frontend
- Google Analytics integration
- Performance monitoring with Lighthouse
- Error tracking with Sentry

### Backend
- Monitor API response times
- Log important events
- Set up alerts for errors
- Monitor database performance

## 🔄 CI/CD Pipeline (Optional)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy Portfolio

on:
  push:
    branches: [ main ]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    - name: Install dependencies
      run: cd frontend && npm install
    - name: Build
      run: cd frontend && npm run build
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID }}
        vercel-project-id: ${{ secrets.PROJECT_ID }}
        working-directory: ./frontend

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Deploy to Railway
      uses: railway-app/railway-action@v1
      with:
        token: ${{ secrets.RAILWAY_TOKEN }}
        working-directory: ./backend
```

## 🆘 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Check FRONTEND_URL environment variable
   - Ensure HTTPS/HTTP protocols match

2. **Database Connection Issues**
   - Verify MongoDB Atlas IP whitelist
   - Check connection string format
   - Ensure database user has proper permissions

3. **Build Failures**
   - Check Node.js version compatibility
   - Clear node_modules and reinstall
   - Check for TypeScript errors

4. **Environment Variables Not Working**
   - Restart the application after setting variables
   - Check variable names (REACT_APP_ prefix for frontend)
   - Verify platform-specific configuration

### Getting Help

If you encounter issues:
1. Check the logs for specific error messages
2. Verify all environment variables are set correctly
3. Test locally first to isolate the issue
4. Check the platform's documentation
5. Contact support if needed

---

## 📝 Deployment Checklist

- [ ] Frontend deployed and accessible
- [ ] Backend deployed and responding to health checks
- [ ] Database connected and working
- [ ] Environment variables configured
- [ ] Contact form working end-to-end
- [ ] HTTPS enabled on both frontend and backend
- [ ] Custom domain configured (if applicable)
- [ ] Monitoring set up
- [ ] Backup strategy in place

---

**Happy Deploying! 🚀**

For questions or support, contact: deepakkeshri263@gmail.com