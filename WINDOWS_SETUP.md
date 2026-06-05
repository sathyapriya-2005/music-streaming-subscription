# 🪟 Windows Setup Guide

## Current Location
You are here: `C:\Users\sathy\Desktop\Music Subscription\music-streaming\backend`

---

## ⚡ Quick Setup Steps

### Step 1: Install Backend Dependencies

You're already in the backend folder, so just run:

```powershell
npm install
```

Wait for installation to complete (2-3 minutes).

---

### Step 2: Install Frontend Dependencies

Open a **NEW PowerShell terminal** and run:

```powershell
cd "C:\Users\sathy\Desktop\Music Subscription\music-streaming\frontend"
npm install
```

Wait for installation to complete.

---

### Step 3: Start MongoDB

**Option A: If you have MongoDB installed locally**

Open a **NEW PowerShell terminal** as Administrator and run:

```powershell
mongod
```

Keep this terminal open.

**Option B: Use MongoDB Atlas (Cloud - Recommended)**

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a free cluster
4. Get connection string
5. Open `backend\.env` file
6. Replace the MONGO_URI line with your connection string:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/music_streaming
   ```

---

### Step 4: Start Backend Server

In your current terminal (backend folder):

```powershell
npm start
```

You should see:
```
Server running on port 5000 in development mode
MongoDB Connected: ...
```

**Keep this terminal open!**

---

### Step 5: Start Frontend

Open a **NEW PowerShell terminal** and run:

```powershell
cd "C:\Users\sathy\Desktop\Music Subscription\music-streaming\frontend"
npm start
```

Browser will automatically open at `http://localhost:3000`

**Keep this terminal open too!**

---

## 🎉 You're Running!

You should now have:
- ✅ Backend running on http://localhost:5000
- ✅ Frontend running on http://localhost:3000
- ✅ MongoDB connected

---

## 🧪 Test the Application

### 1. Register Admin Account
- Go to http://localhost:3000/register
- Name: `Admin User`
- Email: `admin@music.com`
- Password: `admin123`
- Role: **Admin**
- Click "Create Account"

### 2. Create Plans (as Admin)
- Click "Manage Plans"
- Click "+ Create Plan"
- Create a plan:
  - Name: `Premium Plan`
  - Description: `Best for music lovers`
  - Price: `14.99`
  - Duration: `30` days
  - Features: Add 2-3 features
- Click "Create Plan"

### 3. Register User Account
- Logout (top right)
- Go to Register
- Name: `Test User`
- Email: `user@music.com`
- Password: `user1234`
- Role: **User**
- Click "Create Account"

### 4. Subscribe to Plan (as User)
- Click "Plans"
- Click "Subscribe Now" on any plan
- Go to "My Subscription" to see details

### 5. Test Single Subscription Rule
- Try to subscribe to another plan
- You should see error: "You already have an active subscription"
- This proves the rule is working! ✅

---

## 🔧 Troubleshooting

### "npm is not recognized"
Install Node.js from https://nodejs.org/

### "MongoDB connection error"
Use MongoDB Atlas (cloud option) instead of local MongoDB.

### "Port 5000 already in use"
1. Open `backend\.env`
2. Change `PORT=5000` to `PORT=5001`
3. Open `frontend\.env`
4. Change API URL to `http://localhost:5001/api`
5. Restart both servers

### "Cannot find module"
Make sure you ran `npm install` in both backend and frontend folders.

---

## 📂 Folder Structure

```
C:\Users\sathy\Desktop\Music Subscription\
└── music-streaming\
    ├── backend\          ← Backend code
    ├── frontend\         ← Frontend code
    ├── README.md         ← Main documentation
    └── START_HERE.md     ← Quick start guide
```

---

## 🎯 Summary of Commands

**Terminal 1 - Backend:**
```powershell
cd "C:\Users\sathy\Desktop\Music Subscription\music-streaming\backend"
npm install
npm start
```

**Terminal 2 - Frontend:**
```powershell
cd "C:\Users\sathy\Desktop\Music Subscription\music-streaming\frontend"
npm install
npm start
```

**Terminal 3 - MongoDB (if local):**
```powershell
mongod
```

---

## ✅ What to Do Next

1. ✅ Install dependencies (npm install in both folders)
2. ✅ Start MongoDB (local or Atlas)
3. ✅ Start backend server
4. ✅ Start frontend app
5. ✅ Test the application
6. ✅ Create GitHub repository
7. ✅ Deploy (optional - see DEPLOYMENT_CHECKLIST.md)

---

## 🚀 Ready to Deploy?

Once everything works locally, follow **DEPLOYMENT_CHECKLIST.md** to deploy to production.

---

**Happy Coding! 🎵**
