# ✅ Deployment Checklist

## Pre-Deployment Verification

### Local Testing
- [ ] Backend server starts without errors
- [ ] Frontend app starts without errors
- [ ] MongoDB connection successful
- [ ] Can register new user
- [ ] Can login as user
- [ ] Can register new admin
- [ ] Can login as admin
- [ ] User can view plans
- [ ] User can subscribe to plan
- [ ] Single subscription rule works (rejection on second subscription)
- [ ] User can view subscription history
- [ ] User can cancel subscription
- [ ] Admin can create plans
- [ ] Admin can edit plans
- [ ] Admin can activate/deactivate plans
- [ ] Admin can view all subscriptions
- [ ] Admin can view all users
- [ ] Admin dashboard shows correct statistics
- [ ] Role-based access control works (user can't access admin routes)
- [ ] JWT authentication works on all protected routes

---

## GitHub Repository Setup

### 1. Initialize Git
```bash
cd music-streaming
git init
git add .
git commit -m "Initial commit: Music Streaming Subscription Management System"
```

### 2. Create GitHub Repository
- [ ] Go to https://github.com/new
- [ ] Create new repository (e.g., "music-streaming-subscription")
- [ ] Don't initialize with README (we already have one)
- [ ] Copy the repository URL

### 3. Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 4. Verify on GitHub
- [ ] All files are visible
- [ ] README.md displays correctly
- [ ] .env files are NOT pushed (check .gitignore)
- [ ] node_modules are NOT pushed

---

## MongoDB Atlas Setup (Cloud Database)

### 1. Create Account
- [ ] Go to https://www.mongodb.com/cloud/atlas
- [ ] Sign up for free account
- [ ] Verify email

### 2. Create Cluster
- [ ] Click "Build a Database"
- [ ] Choose FREE tier (M0)
- [ ] Select cloud provider and region (closest to you)
- [ ] Name your cluster (e.g., "music-streaming")
- [ ] Click "Create"

### 3. Configure Database Access
- [ ] Go to "Database Access"
- [ ] Click "Add New Database User"
- [ ] Choose "Password" authentication
- [ ] Username: `musicadmin` (or your choice)
- [ ] Password: Generate secure password (save it!)
- [ ] Database User Privileges: "Read and write to any database"
- [ ] Click "Add User"

### 4. Configure Network Access
- [ ] Go to "Network Access"
- [ ] Click "Add IP Address"
- [ ] Click "Allow Access from Anywhere" (0.0.0.0/0)
- [ ] Click "Confirm"

### 5. Get Connection String
- [ ] Go to "Database" → "Connect"
- [ ] Choose "Connect your application"
- [ ] Copy connection string
- [ ] Replace `<password>` with your database user password
- [ ] Replace `<dbname>` with `music_streaming`
- [ ] Save this connection string for backend deployment

Example:
```
mongodb+srv://musicadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/music_streaming?retryWrites=true&w=majority
```

---

## Backend Deployment (Render)

### 1. Sign Up
- [ ] Go to https://render.com
- [ ] Sign up with GitHub account

### 2. Create Web Service
- [ ] Click "New +" → "Web Service"
- [ ] Connect your GitHub repository
- [ ] Select the repository

### 3. Configure Service
- [ ] Name: `music-streaming-backend`
- [ ] Region: Choose closest to you
- [ ] Branch: `main`
- [ ] Root Directory: `backend`
- [ ] Runtime: `Node`
- [ ] Build Command: `npm install`
- [ ] Start Command: `npm start`
- [ ] Instance Type: `Free`

### 4. Add Environment Variables
Click "Advanced" → "Add Environment Variable":
- [ ] `PORT` = `5000`
- [ ] `MONGO_URI` = `your-mongodb-atlas-connection-string`
- [ ] `JWT_SECRET` = `your-super-secret-jwt-key-change-this-in-production`
- [ ] `JWT_EXPIRES_IN` = `7d`
- [ ] `NODE_ENV` = `production`
- [ ] `FRONTEND_URL` = `https://your-frontend-url.vercel.app` (add after frontend deployment)

### 5. Deploy
- [ ] Click "Create Web Service"
- [ ] Wait for deployment (5-10 minutes)
- [ ] Check logs for errors
- [ ] Copy the backend URL (e.g., `https://music-streaming-backend.onrender.com`)

### 6. Test Backend
```bash
curl https://your-backend-url.onrender.com/api
# Should return: {"message":"Music Streaming API is running","status":"OK"}
```

---

## Frontend Deployment (Vercel)

### 1. Sign Up
- [ ] Go to https://vercel.com
- [ ] Sign up with GitHub account

### 2. Import Project
- [ ] Click "Add New..." → "Project"
- [ ] Import your GitHub repository
- [ ] Select the repository

### 3. Configure Project
- [ ] Framework Preset: `Create React App`
- [ ] Root Directory: `frontend`
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `build`

### 4. Add Environment Variable
- [ ] Click "Environment Variables"
- [ ] Add: `REACT_APP_API_URL` = `https://your-backend-url.onrender.com/api`

### 5. Deploy
- [ ] Click "Deploy"
- [ ] Wait for deployment (2-5 minutes)
- [ ] Copy the frontend URL (e.g., `https://music-streaming.vercel.app`)

### 6. Update Backend CORS
- [ ] Go back to Render backend settings
- [ ] Update `FRONTEND_URL` environment variable with your Vercel URL
- [ ] Redeploy backend

---

## Alternative: Frontend Deployment (Netlify)

### 1. Sign Up
- [ ] Go to https://www.netlify.com
- [ ] Sign up with GitHub account

### 2. Create New Site
- [ ] Click "Add new site" → "Import an existing project"
- [ ] Choose GitHub
- [ ] Select your repository

### 3. Configure Build Settings
- [ ] Base directory: `frontend`
- [ ] Build command: `npm run build`
- [ ] Publish directory: `frontend/build`

### 4. Add Environment Variable
- [ ] Go to "Site settings" → "Environment variables"
- [ ] Add: `REACT_APP_API_URL` = `https://your-backend-url.onrender.com/api`

### 5. Deploy
- [ ] Click "Deploy site"
- [ ] Wait for deployment
- [ ] Copy the site URL

---

## Post-Deployment Testing

### Backend Tests
- [ ] Visit `https://your-backend-url.onrender.com/api`
- [ ] Should see: `{"message":"Music Streaming API is running","status":"OK"}`
- [ ] Test registration endpoint with Postman/cURL
- [ ] Test login endpoint
- [ ] Verify MongoDB connection (check Render logs)

### Frontend Tests
- [ ] Visit your frontend URL
- [ ] Should see login page
- [ ] Register new user
- [ ] Login as user
- [ ] View plans
- [ ] Subscribe to plan
- [ ] Register admin
- [ ] Login as admin
- [ ] Create plan
- [ ] View subscriptions
- [ ] Check all navigation links work
- [ ] Test on mobile device

### Integration Tests
- [ ] User registration → creates user in database
- [ ] User login → returns JWT token
- [ ] Subscribe to plan → creates subscription in database
- [ ] Admin creates plan → plan appears in user's plan list
- [ ] Single subscription rule → second subscription rejected
- [ ] Cancel subscription → status changes to cancelled

---

## Update README.md

### Add Live Links
```markdown
## 🌐 Live Deployment Links

**Frontend:** https://your-frontend-url.vercel.app
**Backend:** https://your-backend-url.onrender.com
**GitHub Repository:** https://github.com/YOUR_USERNAME/YOUR_REPO_NAME
```

### Commit and Push
```bash
git add README.md
git commit -m "Add live deployment links"
git push origin main
```

---

## Final Verification

### Documentation
- [ ] README.md has all required sections
- [ ] Live deployment links added to README
- [ ] API endpoints documented
- [ ] Database schema documented
- [ ] Setup instructions clear

### Functionality
- [ ] All user features working
- [ ] All admin features working
- [ ] Authentication working
- [ ] Authorization working
- [ ] Database persistence working
- [ ] Single subscription rule enforced

### Security
- [ ] Passwords hashed
- [ ] JWT tokens working
- [ ] Environment variables used
- [ ] No sensitive data in code
- [ ] CORS configured correctly

### Performance
- [ ] Backend responds quickly
- [ ] Frontend loads fast
- [ ] No console errors
- [ ] No network errors

---

## Submission Checklist

- [ ] GitHub repository created and public
- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] MongoDB Atlas database configured
- [ ] README.md complete with live links
- [ ] All features tested and working
- [ ] Demo credentials work
- [ ] Single subscription rule enforced
- [ ] Role-based access control working
- [ ] JWT authentication working

---

## Demo Credentials for Testing

Add these to your README for evaluators:

```markdown
## 🧪 Demo Credentials

**Admin Account:**
- Email: admin@music.com
- Password: admin123

**User Account:**
- Email: user@music.com
- Password: user1234

Feel free to create your own accounts as well!
```

---

## Troubleshooting

### Backend Not Starting
- Check Render logs
- Verify MongoDB connection string
- Verify all environment variables set
- Check for build errors

### Frontend Not Loading
- Check Vercel/Netlify logs
- Verify REACT_APP_API_URL is correct
- Check browser console for errors
- Verify backend is running

### CORS Errors
- Update FRONTEND_URL in backend environment variables
- Redeploy backend
- Clear browser cache

### Database Connection Failed
- Verify MongoDB Atlas IP whitelist (0.0.0.0/0)
- Check database user credentials
- Verify connection string format
- Check MongoDB Atlas cluster status

---

## 🎉 Congratulations!

Once all items are checked, your project is ready for submission!

**Assignment Status: COMPLETE** ✅

---

**Good luck with your submission! 🚀**
