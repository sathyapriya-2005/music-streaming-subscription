# 🚀 Quick Setup Guide

## Step-by-Step Installation

### 1. Install MongoDB

**Windows:**
- Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
- Install and start MongoDB service
- Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### 2. Backend Setup

```bash
# Navigate to backend
cd music-streaming/backend

# Install dependencies
npm install

# The .env file is already created with default values
# Edit if needed: MONGO_URI, JWT_SECRET, PORT

# Start the server
npm start

# For development with auto-reload
npm run dev
```

**Expected Output:**
```
Server running on port 5000 in development mode
MongoDB Connected: localhost
```

### 3. Frontend Setup

```bash
# Open a new terminal
# Navigate to frontend
cd music-streaming/frontend

# Install dependencies
npm install

# The .env file is already created
# Start the React app
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view music-streaming-frontend in the browser.
Local: http://localhost:3000
```

### 4. Access the Application

Open your browser and go to: **http://localhost:3000**

---

## 🧪 Testing the Application

### Create Admin Account
1. Go to http://localhost:3000/register
2. Fill in the form:
   - Name: Admin User
   - Email: admin@music.com
   - Password: admin123
   - Role: **Admin**
3. Click "Create Account"

### Create User Account
1. Logout (if logged in as admin)
2. Go to http://localhost:3000/register
3. Fill in the form:
   - Name: Test User
   - Email: user@music.com
   - Password: user1234
   - Role: **User**
4. Click "Create Account"

### Admin Workflow
1. Login as admin (admin@music.com / admin123)
2. Go to "Manage Plans"
3. Click "+ Create Plan"
4. Create a few plans:
   - **Basic Plan**: $9.99, 30 days, features: ["Ad-free music", "Standard quality"]
   - **Premium Plan**: $14.99, 30 days, features: ["Ad-free music", "HD quality", "Offline downloads"]
   - **Family Plan**: $19.99, 30 days, features: ["Ad-free music", "HD quality", "Offline downloads", "6 accounts"]
5. View "Subscriptions" and "Users" sections

### User Workflow
1. Logout and login as user (user@music.com / user1234)
2. Go to "Plans"
3. Subscribe to a plan
4. View "My Subscription"
5. Try subscribing to another plan (should be rejected - single subscription rule)
6. Cancel subscription
7. Subscribe to a different plan

---

## 🔧 Troubleshooting

### MongoDB Connection Error
```
Error: MongoDB connection error
```
**Solution:**
- Make sure MongoDB is running: `mongod` or `brew services start mongodb-community`
- Check MONGO_URI in backend/.env
- Try using MongoDB Atlas cloud database

### Port Already in Use
```
Error: Port 5000 is already in use
```
**Solution:**
- Change PORT in backend/.env to another port (e.g., 5001)
- Or kill the process using port 5000

### CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution:**
- Make sure backend is running on port 5000
- Check REACT_APP_API_URL in frontend/.env

### JWT Token Invalid
```
Error: Not authorized, token invalid or expired
```
**Solution:**
- Logout and login again
- Clear browser localStorage
- Check JWT_SECRET in backend/.env

---

## 📦 Dependencies Installation Issues

If `npm install` fails:

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

## 🌐 API Testing with Postman/Thunder Client

### Base URL
```
http://localhost:5000/api
```

### 1. Register User
```
POST /auth/register
Body (JSON):
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "test1234",
  "role": "user"
}
```

### 2. Login
```
POST /auth/login
Body (JSON):
{
  "email": "test@example.com",
  "password": "test1234"
}

Response: { token: "...", user: {...} }
```

### 3. Get Plans (Protected)
```
GET /plans
Headers:
Authorization: Bearer <your-token>
```

### 4. Subscribe to Plan (User only)
```
POST /subscriptions
Headers:
Authorization: Bearer <user-token>
Body (JSON):
{
  "planId": "<plan-id-from-get-plans>"
}
```

### 5. Create Plan (Admin only)
```
POST /plans
Headers:
Authorization: Bearer <admin-token>
Body (JSON):
{
  "name": "Premium Plan",
  "description": "Best plan for music lovers",
  "price": 14.99,
  "durationDays": 30,
  "features": ["Ad-free", "HD Quality", "Offline"]
}
```

---

## 🎯 Next Steps

1. ✅ Test all user flows
2. ✅ Test all admin flows
3. ✅ Verify single subscription rule
4. ✅ Test role-based access control
5. 🚀 Deploy to production
6. 📝 Update README with live links

---

## 📞 Need Help?

- Check the main README.md for detailed documentation
- Review API endpoints section
- Check database schema
- Verify environment variables

**Happy Coding! 🎵**
