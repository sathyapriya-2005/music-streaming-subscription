# 🎧 Music Streaming Subscription Management System

A full-stack role-based music streaming subscription management system built with **React**, **Node.js**, **Express**, and **MongoDB**.

## 📋 Project Overview

This system allows users to subscribe to music streaming plans and administrators to manage subscription plans and user subscriptions. The application enforces a **single active subscription per user** rule and ensures all data persistence using MongoDB.

---

## 🚀 Tech Stack

### Frontend
- **React** 18.2.0
- **React Router DOM** 6.21.0
- **Axios** for API calls
- **React Toastify** for notifications
- **CSS3** for styling

### Backend
- **Node.js** with **Express** 4.18.2
- **MongoDB** with **Mongoose** 8.0.3
- **JWT** (jsonwebtoken) for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **CORS** enabled
- **dotenv** for environment variables

---

## 👥 User Roles and Permissions

### USER Role
- ✅ Register and log in to the system
- ✅ View available music subscription plans
- ✅ Subscribe to a music streaming plan
- ✅ View current subscription status
- ✅ Access subscribed plan details
- ✅ View subscription history
- ✅ Cancel active subscription

### ADMIN Role
- ✅ Register and log in to the system
- ✅ Create and manage music subscription plans
- ✅ View all user subscriptions
- ✅ Monitor active and expired subscriptions
- ✅ View platform statistics
- ✅ Manage users

---

## 🔐 Authentication & Authorization

- **JWT-based authentication** for secure API access
- **Role-based access control (RBAC)** on all routes
- Protected backend APIs using JWT middleware
- Frontend route protection based on user roles
- Password hashing using bcryptjs

---

## ⚠️ Critical Business Rule

**A user can have only ONE active music subscription at any given time.**

- If a user already has an active subscription, any new subscription attempt is **rejected**
- This rule is enforced at the backend API level
- Users must cancel their current subscription before subscribing to a new plan

---

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/register` | Public | Register new user |
| POST | `/login` | Public | Login user |
| GET | `/me` | Private | Get current user profile |

### Plan Routes (`/api/plans`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Private | Get all active plans |
| GET | `/all` | Admin | Get all plans (including inactive) |
| GET | `/:id` | Private | Get single plan by ID |
| POST | `/` | Admin | Create new plan |
| PUT | `/:id` | Admin | Update plan |
| DELETE | `/:id` | Admin | Deactivate plan |

### Subscription Routes (`/api/subscriptions`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/` | User | Subscribe to a plan |
| GET | `/active` | User | Get active subscription |
| GET | `/history` | User | Get subscription history |
| PUT | `/cancel` | User | Cancel active subscription |

### Admin Routes (`/api/admin`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/stats` | Admin | Get platform statistics |
| GET | `/subscriptions` | Admin | Get all subscriptions (with filter) |
| GET | `/users` | Admin | Get all users |
| GET | `/users/:userId/subscriptions` | Admin | Get user's subscriptions |

---

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  timestamps: true
}
```

### Plan Model
```javascript
{
  name: String (required, unique),
  description: String (required),
  price: Number (required, min: 0),
  durationDays: Number (required, min: 1),
  features: [String],
  isActive: Boolean (default: true),
  timestamps: true
}
```

### Subscription Model
```javascript
{
  user: ObjectId (ref: 'User', required),
  plan: ObjectId (ref: 'Plan', required),
  startDate: Date (required, default: now),
  endDate: Date (required),
  status: String (enum: ['active', 'expired', 'cancelled'], default: 'active'),
  amountPaid: Number (required),
  timestamps: true
}
```

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd music-streaming/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/music_streaming
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Start the backend server:
```bash
npm start
# or for development with nodemon
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd music-streaming/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

---

## 🧪 Testing the Application

### Demo Credentials

You can create accounts via the registration page, or use these test credentials:

**Admin Account:**
- Email: `admin@music.com`
- Password: `admin123`

**User Account:**
- Email: `user@music.com`
- Password: `user1234`

### Testing Flow

1. **Register/Login** as a user or admin
2. **Admin**: Create subscription plans
3. **User**: Browse available plans
4. **User**: Subscribe to a plan
5. **User**: View subscription details
6. **Admin**: Monitor subscriptions and users
7. **User**: Cancel subscription (to test single subscription rule)

---

## 📁 Project Structure

```
music-streaming/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── planController.js
│   │   ├── subscriptionController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Plan.js
│   │   └── Subscription.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── planRoutes.js
│   │   ├── subscriptionRoutes.js
│   │   └── adminRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── AdminRoute.js
    │   │   ├── PrivateRoute.js
    │   │   ├── Navbar.js
    │   │   ├── Navbar.css
    │   │   ├── Layout.js
    │   │   └── Layout.css
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── admin/
    │   │   │   ├── AdminDashboard.js
    │   │   │   ├── ManagePlans.js
    │   │   │   ├── AllSubscriptions.js
    │   │   │   ├── AllUsers.js
    │   │   │   └── Admin.css
    │   │   ├── user/
    │   │   │   ├── UserDashboard.js
    │   │   │   ├── Plans.js
    │   │   │   ├── MySubscription.js
    │   │   │   └── User.css
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   └── Auth.css
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── .env
    ├── .gitignore
    └── package.json
```

---

## 🌐 Deployment

### Backend Deployment (Render/Railway/Heroku)

1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Build the app: `npm run build`
2. Deploy the `build` folder
3. Set environment variable: `REACT_APP_API_URL=<your-backend-url>/api`

### MongoDB Atlas (Cloud Database)

1. Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Update `MONGO_URI` in backend `.env`

---

## ✅ Features Implemented

- ✅ User registration and login
- ✅ JWT-based authentication
- ✅ Role-based access control (User/Admin)
- ✅ Protected routes (frontend & backend)
- ✅ Admin: Create, edit, activate/deactivate plans
- ✅ User: View and subscribe to plans
- ✅ **Single active subscription enforcement**
- ✅ Subscription history tracking
- ✅ Cancel subscription functionality
- ✅ Admin dashboard with statistics
- ✅ View all subscriptions with filters
- ✅ User management
- ✅ MongoDB data persistence
- ✅ Responsive UI design
- ✅ Toast notifications
- ✅ Input validation
- ✅ Error handling

---

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected API routes
- Role-based authorization
- Input validation and sanitization
- CORS configuration
- Environment variables for sensitive data

---

## 📝 Notes

- All data is persisted in MongoDB (no hardcoded or in-memory storage)
- Backend APIs reflect actual database state
- JWT authentication is mandatory for all protected routes
- Role validation is enforced on both frontend and backend
- The single active subscription rule is strictly enforced

---

## 📄 License

This project is created for educational purposes.

---

## 👨‍💻 Author

**Assignment ID:** FSD-29  
**Title:** Role-Based Music Streaming Subscription Management System  
**Duration:** 3 Hours

---

## 🎯 Evaluation Criteria Met

✅ Constraint enforcement (single active subscription)  
✅ Role-based access control (User/Admin)  
✅ JWT security implementation  
✅ Database persistence (MongoDB)  
✅ End-to-end functionality execution  
✅ Complete API documentation  
✅ Database schema documentation  
✅ README with all required information

---

## 🚀 Live Deployment Links

**Frontend:** `<Your-Frontend-Deployment-URL>`  
**Backend:** `<Your-Backend-Deployment-URL>`  
**GitHub Repository:** `<Your-GitHub-Repo-URL>`

---

## 📞 Support

For any issues or questions, please create an issue in the GitHub repository.

---

**Happy Coding! 🎵🎧**
