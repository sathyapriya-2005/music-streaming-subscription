# 🚀 START HERE - Quick Start Guide

## Welcome to Music Streaming Subscription Management System!

This is your complete full-stack project for **Assignment FSD-29**.

---

## ⚡ Quick Start (3 Steps)

### Step 1: Install Dependencies

Open terminal in the `music-streaming` folder and run:

```bash
cd backend
npm install
cd ../frontend
npm install
cd ..
```

**Wait for installation to complete** (may take 2-3 minutes)

---

### Step 2: Start MongoDB

**Option A: Local MongoDB**
```bash
# Windows
mongod

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongodb
```

**Option B: MongoDB Atlas (Cloud)**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create free cluster
- Get connection string
- Update `backend/.env` file with your connection string

---

### Step 3: Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

Wait for: `MongoDB Connected` and `Server running on port 5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Browser will open automatically at `http://localhost:3000`

---

## 🎉 You're Ready!

### First Time Setup:

1. **Register an Admin Account**
   - Go to http://localhost:3000/register
   - Name: Admin User
   - Email: admin@music.com
   - Password: admin123
   - Role: **Admin**
   - Click "Create Account"

2. **Create Some Plans (as Admin)**
   - Click "Manage Plans"
   - Click "+ Create Plan"
   - Create 2-3 plans with different prices

3. **Register a User Account**
   - Logout
   - Register again with Role: **User**
   - Email: user@music.com
   - Password: user1234

4. **Subscribe to a Plan (as User)**
   - Click "Plans"
   - Choose a plan
   - Click "Subscribe Now"

5. **Test the System**
   - Try subscribing to another plan (should be rejected!)
   - View "My Subscription"
   - Cancel subscription
   - Subscribe to a different plan

---

## 📚 Documentation

- **README.md** - Complete project documentation
- **SETUP_GUIDE.md** - Detailed setup instructions
- **API_REFERENCE.md** - API endpoints documentation
- **DEPLOYMENT_CHECKLIST.md** - Deployment guide
- **PROJECT_SUMMARY.md** - Assignment completion summary
- **FILES_CREATED.md** - List of all files

---

## 🔧 Troubleshooting

### "MongoDB connection error"
- Make sure MongoDB is running
- Check `backend/.env` for correct MONGO_URI

### "Port 5000 already in use"
- Change PORT in `backend/.env` to 5001
- Or stop the process using port 5000

### "Module not found"
- Run `npm install` in both backend and frontend folders

### Frontend can't connect to backend
- Make sure backend is running on port 5000
- Check `frontend/.env` has correct API URL

---

## 🎯 Project Features

### User Features
✅ Register and login
✅ View available plans
✅ Subscribe to a plan
✅ View subscription status
✅ View subscription history
✅ Cancel subscription
✅ **Single active subscription rule enforced**

### Admin Features
✅ Register and login
✅ Create subscription plans
✅ Edit plans
✅ Activate/deactivate plans
✅ View all subscriptions
✅ View all users
✅ Platform statistics dashboard

---

## 🌐 Tech Stack

**Frontend:** React 18, React Router, Axios, React Toastify
**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
**Database:** MongoDB (local or Atlas)

---

## 📞 Need Help?

1. Check **SETUP_GUIDE.md** for detailed instructions
2. Check **API_REFERENCE.md** for API documentation
3. Check **README.md** for complete documentation
4. Check browser console for errors
5. Check backend terminal for errors

---

## 🚀 Ready to Deploy?

Follow **DEPLOYMENT_CHECKLIST.md** for step-by-step deployment guide:
- MongoDB Atlas setup
- Backend deployment (Render)
- Frontend deployment (Vercel/Netlify)
- Testing and verification

---

## ✅ Assignment Requirements

This project fulfills ALL requirements for **Assignment FSD-29**:

✅ Role-based authentication (User/Admin)
✅ JWT-based security
✅ Single active subscription per user
✅ Database persistence (MongoDB)
✅ Complete CRUD operations
✅ Role-based access control
✅ Responsive UI
✅ Complete documentation

---

## 🎊 You're All Set!

**Open http://localhost:3000 and start exploring!**

**Happy Coding! 🎵🎧**
