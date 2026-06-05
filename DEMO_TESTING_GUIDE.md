# 🧪 Complete Demo Testing Guide

## Step-by-Step Verification & Output Checking

This guide will walk you through testing EVERY feature of the application with expected outputs.

---

## 🚀 Pre-Testing Setup

### 1. Start the Application

**Terminal 1 - Backend:**
```powershell
cd "C:\Users\sathy\Desktop\Music Subscription\music-streaming\backend"
npm start
```

**Expected Output:**
```
Server running on port 5000 in development mode
MongoDB Connected: localhost (or your MongoDB Atlas URL)
```

✅ **Verification:** You should see both messages without errors.

**Terminal 2 - Frontend:**
```powershell
cd "C:\Users\sathy\Desktop\Music Subscription\music-streaming\frontend"
npm start
```

**Expected Output:**
```
Compiled successfully!
webpack compiled with 0 warnings
```

✅ **Verification:** Browser opens automatically at `http://localhost:3000`

---

## 📋 Test Scenario 1: Admin Registration & Login

### Step 1.1: Register Admin Account

1. **Navigate to:** `http://localhost:3000/register`
2. **Fill in the form:**
   - Name: `Admin User`
   - Email: `admin@music.com`
   - Password: `admin123`
   - Role: Select **Admin** from dropdown
3. **Click:** "Create Account"

**Expected Output:**
- ✅ Green toast notification: "Account created! Welcome, Admin User!"
- ✅ Redirected to: `http://localhost:3000/admin`
- ✅ See Admin Dashboard with:
  - Navigation bar showing "ADMIN" badge
  - "Admin Dashboard" heading
  - Statistics cards (all showing 0 initially)
  - Quick Actions section

**Backend Console Output:**
```
POST /api/auth/register 201 - - ms
```

**What to Verify:**
- [ ] Toast notification appears
- [ ] URL changed to /admin
- [ ] Admin badge visible in navbar
- [ ] Dashboard loads correctly
- [ ] No console errors (press F12)

---

### Step 1.2: Logout and Login as Admin

1. **Click:** "Logout" button (top right)
2. **Expected:** Redirected to login page
3. **Fill in login form:**
   - Email: `admin@music.com`
   - Password: `admin123`
4. **Click:** "Sign In"

**Expected Output:**
- ✅ Green toast: "Welcome back, Admin User!"
- ✅ Redirected to Admin Dashboard
- ✅ Token stored in browser (check: F12 → Application → Local Storage → token)

**What to Verify:**
- [ ] Login successful
- [ ] Token exists in localStorage
- [ ] Admin dashboard loads

---

## 📋 Test Scenario 2: Admin Creates Subscription Plans

### Step 2.1: Navigate to Manage Plans

1. **Click:** "🎵 Manage Plans" in navbar
2. **Expected URL:** `http://localhost:3000/admin/plans`

**Expected Output:**
- ✅ "Manage Plans" heading
- ✅ "+ Create Plan" button visible
- ✅ Empty state message: "No plans yet"

---

### Step 2.2: Create First Plan (Basic)

1. **Click:** "+ Create Plan" button
2. **Modal opens** with form
3. **Fill in:**
   - Plan Name: `Basic Plan`
   - Description: `Perfect for casual listeners`
   - Price: `9.99`
   - Duration: `30`
   - Features: 
     - Click "+ Add Feature"
     - Feature 1: `Ad-free music streaming`
     - Feature 2: `Standard audio quality`
     - Feature 3: `Single device playback`
4. **Click:** "Create Plan"

**Expected Output:**
- ✅ Green toast: "Plan created successfully"
- ✅ Modal closes
- ✅ Plan card appears showing:
  - Name: "Basic Plan"
  - Price: "$9.99"
  - Duration: "30 days"
  - Description
  - 3 features listed
  - "Edit" and "Deactivate" buttons

**Backend Console Output:**
```
POST /api/plans 201 - - ms
```

**What to Verify:**
- [ ] Plan created successfully
- [ ] Plan card displays correctly
- [ ] All features visible
- [ ] No errors in console

---

### Step 2.3: Create Second Plan (Premium)

1. **Click:** "+ Create Plan" again
2. **Fill in:**
   - Plan Name: `Premium Plan`
   - Description: `Best for music enthusiasts`
   - Price: `14.99`
   - Duration: `30`
   - Features:
     - `Ad-free music streaming`
     - `HD audio quality`
     - `Offline downloads`
     - `Multi-device playback`
3. **Click:** "Create Plan"

**Expected Output:**
- ✅ Green toast: "Plan created successfully"
- ✅ Second plan card appears
- ✅ Now showing 2 plans

---

### Step 2.4: Create Third Plan (Family)

1. **Click:** "+ Create Plan"
2. **Fill in:**
   - Plan Name: `Family Plan`
   - Description: `Perfect for the whole family`
   - Price: `19.99`
   - Duration: `30`
   - Features:
     - `Ad-free music streaming`
     - `HD audio quality`
     - `Offline downloads`
     - `Up to 6 accounts`
     - `Family mix playlists`
3. **Click:** "Create Plan"

**Expected Output:**
- ✅ 3 plan cards visible
- ✅ All plans showing correct information

**What to Verify:**
- [ ] 3 plans created
- [ ] All details correct
- [ ] Plans sorted/displayed properly

---

### Step 2.5: Edit a Plan

1. **Click:** "Edit" button on Premium Plan
2. **Modal opens** with existing data
3. **Change:**
   - Price: `16.99`
   - Add feature: `Exclusive content`
4. **Click:** "Update Plan"

**Expected Output:**
- ✅ Green toast: "Plan updated successfully"
- ✅ Plan card shows new price: "$16.99"
- ✅ New feature appears in list

**What to Verify:**
- [ ] Price updated
- [ ] New feature added
- [ ] Other details unchanged

---

### Step 2.6: Deactivate a Plan

1. **Click:** "Deactivate" button on Basic Plan
2. **Expected Output:**
   - ✅ Green toast: "Plan deactivated"
   - ✅ Plan card shows "Inactive" badge
   - ✅ Plan appears grayed out
   - ✅ Button changes to "Activate"

**What to Verify:**
- [ ] Plan marked as inactive
- [ ] Visual indication of inactive state

---

### Step 2.7: Reactivate the Plan

1. **Click:** "Activate" button on Basic Plan
2. **Expected Output:**
   - ✅ Green toast: "Plan activated"
   - ✅ "Inactive" badge removed
   - ✅ Plan appears normal
   - ✅ Button changes back to "Deactivate"

---

## 📋 Test Scenario 3: User Registration & Subscription

### Step 3.1: Register User Account

1. **Click:** "Logout" (top right)
2. **Navigate to:** Register page
3. **Fill in:**
   - Name: `Test User`
   - Email: `user@music.com`
   - Password: `user1234`
   - Role: Select **User**
4. **Click:** "Create Account"

**Expected Output:**
- ✅ Green toast: "Account created! Welcome, Test User!"
- ✅ Redirected to: `http://localhost:3000/dashboard`
- ✅ See User Dashboard with:
  - "USER" badge in navbar
  - Welcome message: "👋 Welcome, Test User!"
  - "No active subscription" message
  - "Browse Plans" button

**What to Verify:**
- [ ] User role badge visible
- [ ] User dashboard loads
- [ ] No active subscription shown
- [ ] URL is /dashboard

---

### Step 3.2: Browse Available Plans

1. **Click:** "Browse Plans" or "🎵 Plans" in navbar
2. **Expected URL:** `http://localhost:3000/plans`

**Expected Output:**
- ✅ "Music Subscription Plans" heading
- ✅ 2 active plans visible (Basic and Premium - Family if you created it)
- ✅ Inactive plans NOT shown
- ✅ Each plan shows:
  - Name
  - Price
  - Duration
  - Description
  - Features list
  - "Subscribe Now" button

**What to Verify:**
- [ ] Only active plans shown
- [ ] All plan details visible
- [ ] Subscribe buttons present

---

### Step 3.3: Subscribe to Premium Plan

1. **Click:** "Subscribe Now" on Premium Plan
2. **Wait for processing** (1-2 seconds)

**Expected Output:**
- ✅ Green toast: "Successfully subscribed to plan!"
- ✅ Auto-redirect to: `http://localhost:3000/my-subscription`
- ✅ See subscription details:
  - Plan name: "🎵 Premium Plan"
  - Status badge: "ACTIVE" (green)
  - Amount Paid: "$16.99"
  - Start Date: Today's date
  - End Date: 30 days from today
  - Days Remaining: "30 days"
  - Plan features listed
  - "Cancel Subscription" button (red)

**Backend Console Output:**
```
POST /api/subscriptions 201 - - ms
```

**What to Verify:**
- [ ] Subscription created
- [ ] All details correct
- [ ] Dates calculated correctly
- [ ] Features displayed
- [ ] Cancel button visible

---

### Step 3.4: View Dashboard with Active Subscription

1. **Click:** "🏠 Dashboard" in navbar
2. **Expected URL:** `http://localhost:3000/dashboard`

**Expected Output:**
- ✅ "Current Subscription" card shows:
  - Plan name: "🎵 Premium Plan"
  - Status: "ACTIVE" badge
  - Price: "$16.99"
  - Expiry date
  - Days remaining: "30 days" (green)
  - "View Details" button
- ✅ Plan features listed

**What to Verify:**
- [ ] Subscription info displayed
- [ ] Days remaining shown
- [ ] Status is active

---

### Step 3.5: Test Single Subscription Rule (CRITICAL)

1. **Click:** "🎵 Plans" in navbar
2. **Try to subscribe to Family Plan**
3. **Click:** "Subscribe Now" on Family Plan

**Expected Output:**
- ✅ **RED toast error:** "You already have an active subscription. Cancel it before subscribing to a new plan."
- ✅ **NO new subscription created**
- ✅ Still on plans page
- ✅ Current subscription unchanged

**Backend Console Output:**
```
POST /api/subscriptions 400 - - ms
```

**What to Verify:**
- [ ] ⚠️ **CRITICAL:** Second subscription REJECTED
- [ ] Error message displayed
- [ ] No new subscription created
- [ ] Original subscription still active

**This proves the single subscription rule is working!** ✅

---

### Step 3.6: View Subscription History

1. **Click:** "📋 My Subscription" in navbar
2. **Scroll down** to "Subscription History" section

**Expected Output:**
- ✅ One subscription entry showing:
  - Plan: "🎵 Premium Plan"
  - Amount: "$16.99"
  - Dates: Start and end dates
  - Subscribed on: Today's date
  - Status badge: "ACTIVE"

**What to Verify:**
- [ ] History shows current subscription
- [ ] All details correct

---

### Step 3.7: Cancel Subscription

1. **In "My Subscription" page**
2. **Click:** "Cancel Subscription" button (red)
3. **Confirm** in the browser alert dialog

**Expected Output:**
- ✅ Green toast: "Subscription cancelled successfully"
- ✅ Status badge changes to: "CANCELLED" (gray)
- ✅ "Cancel Subscription" button disappears
- ✅ Subscription still visible but marked cancelled

**Backend Console Output:**
```
PUT /api/subscriptions/cancel 200 - - ms
```

**What to Verify:**
- [ ] Status changed to cancelled
- [ ] Can no longer cancel again
- [ ] Subscription details still visible

---

### Step 3.8: Subscribe to Different Plan After Cancellation

1. **Click:** "🎵 Plans" in navbar
2. **Click:** "Subscribe Now" on Family Plan

**Expected Output:**
- ✅ Green toast: "Successfully subscribed to plan!"
- ✅ New subscription created successfully
- ✅ Redirected to subscription page
- ✅ Shows Family Plan as active

**What to Verify:**
- [ ] Can subscribe after cancelling
- [ ] New subscription is active
- [ ] Old subscription still in history as cancelled

---

### Step 3.9: Check Subscription History Again

1. **In "My Subscription" page**
2. **Scroll to history section**

**Expected Output:**
- ✅ **Two entries** in history:
  1. Family Plan - ACTIVE
  2. Premium Plan - CANCELLED
- ✅ Sorted by date (newest first)

**What to Verify:**
- [ ] Both subscriptions in history
- [ ] Correct statuses
- [ ] Proper sorting

---

## 📋 Test Scenario 4: Admin Monitoring

### Step 4.1: Switch to Admin Account

1. **Logout** as user
2. **Login** as admin:
   - Email: `admin@music.com`
   - Password: `admin123`

---

### Step 4.2: Check Admin Dashboard Statistics

1. **Navigate to:** `http://localhost:3000/admin`

**Expected Output:**
- ✅ Statistics cards showing:
  - **Total Users:** 1 (the user account)
  - **Active Subscriptions:** 1 (Family Plan)
  - **Total Subscriptions:** 2 (Premium + Family)
  - **Total Revenue:** $36.98 ($16.99 + $19.99)
  - **Expired:** 0
  - **Cancelled:** 1 (Premium Plan)

**What to Verify:**
- [ ] User count correct
- [ ] Active subscriptions correct
- [ ] Total subscriptions correct
- [ ] Revenue calculated correctly
- [ ] Cancelled count correct

---

### Step 4.3: View All Subscriptions

1. **Click:** "📋 Subscriptions" in navbar
2. **Expected URL:** `http://localhost:3000/admin/subscriptions`

**Expected Output:**
- ✅ Table showing **2 subscriptions**:
  
  **Row 1:**
  - User: Test User (user@music.com)
  - Plan: Family Plan (30 days)
  - Amount: $19.99
  - Start Date: Today
  - End Date: 30 days from today
  - Status: ACTIVE (green badge)
  - Created: Today
  
  **Row 2:**
  - User: Test User (user@music.com)
  - Plan: Premium Plan (30 days)
  - Amount: $16.99
  - Start Date: Earlier today
  - End Date: 30 days from start
  - Status: CANCELLED (gray badge)
  - Created: Earlier today

**What to Verify:**
- [ ] Both subscriptions visible
- [ ] User details shown
- [ ] Plan details shown
- [ ] Correct statuses
- [ ] Dates accurate

---

### Step 4.4: Filter Subscriptions by Status

1. **Select filter dropdown:** "Active"
2. **Expected Output:**
   - ✅ Only 1 subscription shown (Family Plan)
   - ✅ Total: 1

3. **Select filter:** "Cancelled"
4. **Expected Output:**
   - ✅ Only 1 subscription shown (Premium Plan)
   - ✅ Total: 1

5. **Select filter:** "All Subscriptions"
6. **Expected Output:**
   - ✅ Both subscriptions shown
   - ✅ Total: 2

**What to Verify:**
- [ ] Filters work correctly
- [ ] Count updates
- [ ] Correct subscriptions shown

---

### Step 4.5: View All Users

1. **Click:** "👥 Users" in navbar
2. **Expected URL:** `http://localhost:3000/admin/users`

**Expected Output:**
- ✅ "Total Users: 1" displayed
- ✅ User card showing:
  - Avatar with initials: "TU"
  - Name: "Test User"
  - Email: "user@music.com"
  - Joined date: Today
  - User ID: (last 8 characters)

**What to Verify:**
- [ ] User count correct
- [ ] User details displayed
- [ ] Avatar shows initials
- [ ] Join date correct

---

## 📋 Test Scenario 5: Role-Based Access Control

### Step 5.1: Test User Cannot Access Admin Routes

1. **Logout** as admin
2. **Login** as user (user@music.com / user1234)
3. **Try to access:** `http://localhost:3000/admin`

**Expected Output:**
- ✅ **Automatically redirected** to: `http://localhost:3000/dashboard`
- ✅ Cannot access admin pages
- ✅ No error, just redirect

**What to Verify:**
- [ ] User blocked from admin routes
- [ ] Redirected to user dashboard
- [ ] No admin menu items visible

---

### Step 5.2: Test Admin Cannot Access User-Only Routes

1. **Logout** as user
2. **Login** as admin
3. **Try to access:** `http://localhost:3000/plans`

**Expected Output:**
- ✅ **Automatically redirected** to: `http://localhost:3000/admin`
- ✅ Cannot subscribe to plans
- ✅ Admin sees admin dashboard

**What to Verify:**
- [ ] Admin blocked from user subscription routes
- [ ] Redirected to admin dashboard

---

## 📋 Test Scenario 6: Authentication & Security

### Step 6.1: Test Unauthenticated Access

1. **Logout** completely
2. **Try to access:** `http://localhost:3000/dashboard`

**Expected Output:**
- ✅ **Redirected to:** `http://localhost:3000/login`
- ✅ Must login to access

3. **Try to access:** `http://localhost:3000/admin`

**Expected Output:**
- ✅ **Redirected to:** `http://localhost:3000/login`

**What to Verify:**
- [ ] Protected routes require login
- [ ] Redirect to login page
- [ ] No access without authentication

---

### Step 6.2: Test JWT Token Expiration

1. **Login** as user
2. **Open browser DevTools** (F12)
3. **Go to:** Application → Local Storage → http://localhost:3000
4. **Delete** the "token" entry
5. **Try to navigate** to any page

**Expected Output:**
- ✅ **Automatically redirected** to login
- ✅ Token required for access

**What to Verify:**
- [ ] Token deletion logs user out
- [ ] Redirect to login
- [ ] Must re-authenticate

---

## 📋 Test Scenario 7: Error Handling

### Step 7.1: Test Invalid Login

1. **Go to login page**
2. **Enter:**
   - Email: `wrong@email.com`
   - Password: `wrongpass`
3. **Click:** "Sign In"

**Expected Output:**
- ✅ **Red toast error:** "Invalid email or password"
- ✅ Stays on login page
- ✅ No redirect

**What to Verify:**
- [ ] Error message shown
- [ ] No login
- [ ] User-friendly error

---

### Step 7.2: Test Duplicate Email Registration

1. **Go to register page**
2. **Try to register with:**
   - Email: `user@music.com` (already exists)
   - Password: `test1234`
3. **Click:** "Create Account"

**Expected Output:**
- ✅ **Red toast error:** "User already exists with this email"
- ✅ No account created
- ✅ Stays on register page

**What to Verify:**
- [ ] Duplicate email rejected
- [ ] Error message clear
- [ ] No duplicate accounts

---

### Step 7.3: Test Form Validation

1. **Go to register page**
2. **Try to submit with:**
   - Password: `123` (too short)
3. **Click:** "Create Account"

**Expected Output:**
- ✅ **Red toast error:** "Password must be at least 6 characters"
- ✅ Form not submitted

**What to Verify:**
- [ ] Validation works
- [ ] Helpful error messages
- [ ] Form prevents invalid data

---

## ✅ Final Verification Checklist

### Authentication & Authorization
- [ ] User registration works
- [ ] Admin registration works
- [ ] Login works for both roles
- [ ] Logout works
- [ ] JWT tokens stored and used
- [ ] Protected routes require authentication
- [ ] Role-based access control works
- [ ] Users cannot access admin routes
- [ ] Admins cannot access user-only routes

### Admin Features
- [ ] Create subscription plans
- [ ] Edit subscription plans
- [ ] Activate/deactivate plans
- [ ] View all subscriptions
- [ ] Filter subscriptions by status
- [ ] View all users
- [ ] Dashboard statistics accurate
- [ ] Revenue calculation correct

### User Features
- [ ] Browse available plans
- [ ] Subscribe to a plan
- [ ] View active subscription
- [ ] View subscription history
- [ ] Cancel subscription
- [ ] Dashboard shows subscription status
- [ ] Days remaining calculated correctly

### Critical Business Rule
- [ ] ⚠️ **SINGLE SUBSCRIPTION RULE ENFORCED**
- [ ] Second subscription attempt rejected
- [ ] Error message displayed
- [ ] Can subscribe after cancelling
- [ ] Only one active subscription at a time

### Database Persistence
- [ ] Users saved to database
- [ ] Plans saved to database
- [ ] Subscriptions saved to database
- [ ] Data persists after server restart
- [ ] Relationships maintained

### UI/UX
- [ ] Responsive design works
- [ ] Toast notifications appear
- [ ] Loading states shown
- [ ] Empty states displayed
- [ ] Forms validate input
- [ ] Error messages clear
- [ ] Navigation works
- [ ] Role badges visible

### Security
- [ ] Passwords hashed (not visible in database)
- [ ] JWT tokens required
- [ ] Invalid credentials rejected
- [ ] Duplicate emails prevented
- [ ] Input validation works
- [ ] No console errors

---

## 🎯 Expected Final State

After completing all tests, you should have:

**Database:**
- 2 users (admin, user)
- 3 plans (Basic, Premium, Family)
- 2 subscriptions (1 active, 1 cancelled)

**Admin Dashboard:**
- Total Users: 1
- Active Subscriptions: 1
- Total Subscriptions: 2
- Total Revenue: $36.98
- Cancelled: 1

**User Account:**
- 1 active subscription (Family Plan)
- 1 cancelled subscription (Premium Plan)
- Can view both in history

---

## 🎉 Success Criteria

✅ **All features working**
✅ **Single subscription rule enforced**
✅ **Role-based access control working**
✅ **Database persistence confirmed**
✅ **No console errors**
✅ **All CRUD operations functional**
✅ **Authentication & authorization secure**

---

## 📸 Screenshots to Take (Optional)

1. Login page
2. Admin dashboard with statistics
3. Manage plans page with 3 plans
4. User dashboard with active subscription
5. Plans listing page
6. My subscription page
7. Subscription history
8. Error message when trying second subscription
9. Admin subscriptions table
10. Admin users page

---

## 🚀 You're Done!

If all tests pass, your application is **fully functional** and ready for:
- ✅ GitHub repository
- ✅ Deployment
- ✅ Submission

**Congratulations! 🎉**
