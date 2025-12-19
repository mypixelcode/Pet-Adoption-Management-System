# 🚀 Deployment Guide

This guide will help you deploy the Pet Adoption Management System to production.

---

## 📋 Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] Environment variables configured
- [ ] Database connection tested
- [ ] API endpoints working
- [ ] Frontend connected to backend
- [ ] No console errors
- [ ] Responsive design verified
- [ ] Production build tested

---

## 🗄️ Database Deployment (MongoDB Atlas)

### Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new cluster (Free tier is sufficient)

### Step 2: Configure Database

1. **Network Access:**

   - Add IP Address: `0.0.0.0/0` (Allow access from anywhere)
   - Or add specific IPs of your hosting services

2. **Database User:**

   - Create a new database user
   - Username: `petadopt-admin`
   - Password: Generate strong password
   - Save credentials securely

3. **Get Connection String:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
   - Example: `mongodb+srv://petadopt-admin:password@cluster0.xxxxx.mongodb.net/pet-adoption?retryWrites=true&w=majority`

---

## 🔧 Backend Deployment

### Option 1: Railway

**Why Railway?**

- Free tier available
- Easy deployment
- Automatic HTTPS
- Good performance

**Steps:**

1. **Prepare Your Code:**

```bash
cd server
# Ensure package.json has start script
```

2. **Deploy to Railway:**

   - Go to [Railway.app](https://railway.app/)
   - Sign up with GitHub
   - Click "New Project" > "Deploy from GitHub repo"
   - Select your repository
   - Railway will detect Node.js automatically

3. **Add Environment Variables:**

   - Go to your project > Variables
   - Add these variables:

   ```
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_super_secret_production_key
   JWT_EXPIRE=7d
   CLIENT_URL=your_frontend_url
   ```

4. **Deploy:**
   - Railway will automatically deploy
   - Get your backend URL (e.g., `https://your-app.railway.app`)

### Option 2: Render

**Steps:**

1. **Create Account:**

   - Go to [Render.com](https://render.com/)
   - Sign up with GitHub

2. **Create Web Service:**

   - New > Web Service
   - Connect your repository
   - Select `server` folder as root directory

3. **Configure:**

   - Name: `pet-adoption-api`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`

4. **Add Environment Variables:**
   - Same as Railway above

---

## 🌐 Frontend Deployment

### Option 1: Vercel (Recommended)

**Why Vercel?**

- Optimized for React
- Free tier
- Automatic deployments
- Fast CDN

**Steps:**

1. **Prepare Your Code:**

```bash
cd client
# Update .env with production API URL
# Create .env.production if needed
```

Create `.env.production`:

```env
REACT_APP_API_URL=https://your-backend-url.railway.app/api
```

2. **Deploy to Vercel:**

   - Go to [Vercel.com](https://vercel.com/)
   - Sign up with GitHub
   - Click "Add New" > "Project"
   - Import your repository
   - Select `client` folder as root directory

3. **Configure:**

   - Framework Preset: Create React App
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `build`

4. **Environment Variables:**

   - Add `REACT_APP_API_URL` with your backend URL

5. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete
   - Get your URL (e.g., `https://pet-adoption.vercel.app`)

### Option 2: Netlify

**Steps:**

1. **Build Your App:**

```bash
cd client
npm run build
```

2. **Deploy to Netlify:**

   - Go to [Netlify.com](https://netlify.com/)
   - Sign up
   - Drag and drop the `build` folder
   - Or connect GitHub repository

3. **Configure:**

   - Build command: `npm run build`
   - Publish directory: `build`
   - Environment variables: `REACT_APP_API_URL`

4. **Add Redirects:**
   Create `client/public/_redirects`:
   ```
   /*    /index.html   200
   ```

---

## 🔐 Security Checklist

### Backend:

- [ ] Strong JWT_SECRET (32+ characters)
- [ ] MongoDB user has strong password
- [ ] CORS configured with specific origin
- [ ] Rate limiting enabled (optional)
- [ ] Input validation on all endpoints
- [ ] Passwords hashed with bcrypt
- [ ] Environment variables not committed

### Frontend:

- [ ] API URL in environment variable
- [ ] No sensitive data in client code
- [ ] HTTPS enforced
- [ ] XSS protection implemented

---

## 🔗 Connecting Frontend and Backend

1. **Update Backend CORS:**

```javascript
// server/server.js
app.use(
  cors({
    origin: process.env.CLIENT_URL || "https://your-frontend.vercel.app",
    credentials: true,
  })
);
```

2. **Update Frontend API URL:**

```env
# client/.env.production
REACT_APP_API_URL=https://your-backend.railway.app/api
```

3. **Test Connection:**
   - Open browser console
   - Try logging in
   - Check Network tab for API calls
   - Verify no CORS errors

---

## 📊 Post-Deployment Testing

### Functionality Tests:

- [ ] User registration works
- [ ] User login works
- [ ] Browse pets loads correctly
- [ ] Search and filters work
- [ ] Pet details page displays
- [ ] Application submission works
- [ ] Admin login works
- [ ] Admin can add/edit/delete pets
- [ ] Admin can approve/reject applications

### Performance Tests:

- [ ] Pages load quickly (< 3 seconds)
- [ ] Images load properly
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Works on different browsers

---

## 🐛 Common Deployment Issues

### Issue 1: CORS Error

```
Access to XMLHttpRequest has been blocked by CORS policy
```

**Solution:**

- Verify CLIENT_URL in backend matches frontend URL
- Include protocol (https://)
- Redeploy backend after changes

### Issue 2: Database Connection Failed

```
MongoServerError: Authentication failed
```

**Solution:**

- Check MongoDB Atlas username/password
- Verify connection string format
- Check IP whitelist (use 0.0.0.0/0 for testing)

### Issue 3: Environment Variables Not Working

```
undefined values for process.env variables
```

**Solution:**

- Verify variables are set in hosting platform
- Restart the service
- For frontend, variables must start with `REACT_APP_`

### Issue 4: 404 on React Routes

```
Cannot GET /pets/123
```

**Solution:**

- Add redirect rule for SPA
- Netlify: Create `_redirects` file
- Vercel: Add `vercel.json` with rewrites

---

## 🔄 Continuous Deployment

### Automatic Deployments:

**Railway/Render (Backend):**

- Push to `main` branch
- Automatically deploys
- Monitor build logs

**Vercel/Netlify (Frontend):**

- Push to `main` branch
- Automatically builds and deploys
- Preview deployments for PRs

---

## 📈 Monitoring & Maintenance

### Monitoring:

- Check error logs regularly
- Monitor database usage
- Track API response times
- Set up alerts for downtime

### Maintenance Tasks:

- Regular security updates
- Database backups
- Performance optimization
- User feedback implementation

---

## 🎉 Deployment Complete!

Your application is now live! Share these URLs:

**Frontend:** `https://your-app.vercel.app`
**Backend API:** `https://your-api.railway.app/api`

### Sample Credentials for Testing:

```
Admin: admin@petadopt.com / admin123
User: john@example.com / password123
```

---

## 📚 Additional Resources

- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Railway Documentation](https://docs.railway.app/)
- [Vercel Documentation](https://vercel.com/docs)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)
- [Express Production Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)

---

## 🆘 Support

If you encounter issues during deployment:

1. Check hosting platform logs
2. Verify environment variables
3. Test API endpoints directly
4. Check browser console for errors
5. Review CORS configuration

---

**Congratulations on deploying your Pet Adoption System! 🐾**
