import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/user/UserDashboard';
import Plans from './pages/user/Plans';
import MySubscription from './pages/user/MySubscription';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManagePlans from './pages/admin/ManagePlans';
import AllSubscriptions from './pages/admin/AllSubscriptions';
import AllUsers from './pages/admin/AllUsers';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* User routes */}
          <Route path="/dashboard" element={<PrivateRoute role="user"><UserDashboard /></PrivateRoute>} />
          <Route path="/plans" element={<PrivateRoute role="user"><Plans /></PrivateRoute>} />
          <Route path="/my-subscription" element={<PrivateRoute role="user"><MySubscription /></PrivateRoute>} />

          {/* Admin routes */}
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/plans" element={<AdminRoute><ManagePlans /></AdminRoute>} />
          <Route path="/admin/subscriptions" element={<AdminRoute><AllSubscriptions /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><AllUsers /></AdminRoute>} />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        theme="dark"
      />
    </AuthProvider>
  );
}

export default App;
