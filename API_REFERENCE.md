# 📡 API Reference - Quick Guide

## Base URL
```
http://localhost:5000/api
```

---

## 🔐 Authentication Endpoints

### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"  // or "admin"
}

Response: 201 Created
{
  "message": "Registration successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>

Response: 200 OK
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

## 🎵 Plan Endpoints

### Get All Active Plans
```http
GET /plans
Authorization: Bearer <token>

Response: 200 OK
{
  "plans": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Basic Plan",
      "description": "Perfect for casual listeners",
      "price": 9.99,
      "durationDays": 30,
      "features": ["Ad-free music", "Standard quality"],
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Get Single Plan
```http
GET /plans/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "plan": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Basic Plan",
    "description": "Perfect for casual listeners",
    "price": 9.99,
    "durationDays": 30,
    "features": ["Ad-free music", "Standard quality"],
    "isActive": true
  }
}
```

### Create Plan (Admin Only)
```http
POST /plans
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Premium Plan",
  "description": "Best for music enthusiasts",
  "price": 14.99,
  "durationDays": 30,
  "features": ["Ad-free music", "HD quality", "Offline downloads"]
}

Response: 201 Created
{
  "message": "Plan created successfully",
  "plan": { ... }
}
```

### Update Plan (Admin Only)
```http
PUT /plans/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Premium Plus",
  "price": 16.99,
  "isActive": true
}

Response: 200 OK
{
  "message": "Plan updated successfully",
  "plan": { ... }
}
```

### Deactivate Plan (Admin Only)
```http
DELETE /plans/:id
Authorization: Bearer <admin-token>

Response: 200 OK
{
  "message": "Plan deactivated successfully"
}
```

### Get All Plans Including Inactive (Admin Only)
```http
GET /plans/all
Authorization: Bearer <admin-token>

Response: 200 OK
{
  "plans": [ ... ]
}
```

---

## 📋 Subscription Endpoints

### Subscribe to Plan (User Only)
```http
POST /subscriptions
Authorization: Bearer <user-token>
Content-Type: application/json

{
  "planId": "507f1f77bcf86cd799439011"
}

Response: 201 Created
{
  "message": "Successfully subscribed to plan",
  "subscription": {
    "_id": "507f1f77bcf86cd799439012",
    "user": "507f1f77bcf86cd799439010",
    "plan": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Premium Plan",
      "price": 14.99,
      "durationDays": 30
    },
    "startDate": "2024-01-01T00:00:00.000Z",
    "endDate": "2024-01-31T00:00:00.000Z",
    "status": "active",
    "amountPaid": 14.99
  }
}

Error (if already has active subscription): 400 Bad Request
{
  "message": "You already have an active subscription. Cancel it before subscribing to a new plan.",
  "currentSubscription": { ... }
}
```

### Get Active Subscription (User Only)
```http
GET /subscriptions/active
Authorization: Bearer <user-token>

Response: 200 OK
{
  "subscription": {
    "_id": "507f1f77bcf86cd799439012",
    "user": "507f1f77bcf86cd799439010",
    "plan": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Premium Plan",
      "price": 14.99,
      "durationDays": 30,
      "features": ["Ad-free music", "HD quality"]
    },
    "startDate": "2024-01-01T00:00:00.000Z",
    "endDate": "2024-01-31T00:00:00.000Z",
    "status": "active",
    "amountPaid": 14.99
  }
}

Error (if no active subscription): 404 Not Found
{
  "message": "No active subscription found"
}
```

### Get Subscription History (User Only)
```http
GET /subscriptions/history
Authorization: Bearer <user-token>

Response: 200 OK
{
  "subscriptions": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "user": "507f1f77bcf86cd799439010",
      "plan": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Premium Plan",
        "price": 14.99
      },
      "startDate": "2024-01-01T00:00:00.000Z",
      "endDate": "2024-01-31T00:00:00.000Z",
      "status": "active",
      "amountPaid": 14.99,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Cancel Subscription (User Only)
```http
PUT /subscriptions/cancel
Authorization: Bearer <user-token>

Response: 200 OK
{
  "message": "Subscription cancelled successfully",
  "subscription": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "cancelled",
    ...
  }
}

Error (if no active subscription): 404 Not Found
{
  "message": "No active subscription to cancel"
}
```

---

## 👨‍💼 Admin Endpoints

### Get Platform Statistics
```http
GET /admin/stats
Authorization: Bearer <admin-token>

Response: 200 OK
{
  "stats": {
    "totalUsers": 150,
    "totalSubscriptions": 200,
    "activeSubscriptions": 120,
    "expiredSubscriptions": 60,
    "cancelledSubscriptions": 20,
    "totalRevenue": 2499.80
  }
}
```

### Get All Subscriptions
```http
GET /admin/subscriptions
Authorization: Bearer <admin-token>

Optional Query Parameters:
?status=active
?status=expired
?status=cancelled

Response: 200 OK
{
  "subscriptions": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "user": {
        "_id": "507f1f77bcf86cd799439010",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "plan": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Premium Plan",
        "price": 14.99,
        "durationDays": 30
      },
      "startDate": "2024-01-01T00:00:00.000Z",
      "endDate": "2024-01-31T00:00:00.000Z",
      "status": "active",
      "amountPaid": 14.99,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 120
}
```

### Get All Users
```http
GET /admin/users
Authorization: Bearer <admin-token>

Response: 200 OK
{
  "users": [
    {
      "_id": "507f1f77bcf86cd799439010",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 150
}
```

### Get User's Subscriptions
```http
GET /admin/users/:userId/subscriptions
Authorization: Bearer <admin-token>

Response: 200 OK
{
  "user": {
    "_id": "507f1f77bcf86cd799439010",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  },
  "subscriptions": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "plan": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Premium Plan",
        "price": 14.99,
        "durationDays": 30
      },
      "startDate": "2024-01-01T00:00:00.000Z",
      "endDate": "2024-01-31T00:00:00.000Z",
      "status": "active",
      "amountPaid": 14.99
    }
  ]
}
```

---

## ⚠️ Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error message",
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, no token provided"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied. Admins only."
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error message"
}
```

---

## 🔑 Authentication Flow

1. **Register or Login** → Receive JWT token
2. **Store token** in localStorage or secure storage
3. **Include token** in Authorization header for all protected requests:
   ```
   Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
4. **Token expires** after 7 days → User must login again

---

## 🧪 Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test1234","role":"user"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test1234"}'
```

### Get Plans (with token)
```bash
curl -X GET http://localhost:5000/api/plans \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Subscribe to Plan
```bash
curl -X POST http://localhost:5000/api/subscriptions \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{"planId":"PLAN_ID_HERE"}'
```

---

## 📝 Notes

- All timestamps are in ISO 8601 format (UTC)
- All prices are in USD
- Duration is in days
- Token must be included in Authorization header for protected routes
- Admin routes require admin role
- User routes require user role
- Some routes are accessible by both roles (e.g., GET /plans)

---

**Happy API Testing! 🚀**
