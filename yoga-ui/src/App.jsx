// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentClasses from './pages/StudentClasses';
import TeacherClasses from './pages/TeacherClasses';
import StudentPayments from './pages/StudentPayments';
import Students from "./pages/Alunos";
import Classes from "./pages/Aulas";
import Payments from "./pages/Pagamentos";
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import './App.css';

// Role-based route protection
const PrivateRoute = ({ children, allowedRoles }) => {
  const userStr = localStorage.getItem('user');

  if (!userStr) {
    return <Navigate to="/" />;
  }

  const user = JSON.parse(userStr);

  // If allowedRoles is specified, check if user's role is allowed
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to their appropriate dashboard
    if (user.role === 'admin') return <Navigate to="/dashboard" />;
    if (user.role === 'teacher') return <Navigate to="/teacher/dashboard" />;
    if (user.role === 'student') return <Navigate to="/student/dashboard" />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/students"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <Students />
            </PrivateRoute>
          }
        />
        <Route
          path="/classes"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <Classes />
            </PrivateRoute>
          }
        />
        <Route
          path="/payments"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <Payments />
            </PrivateRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <Reports />
            </PrivateRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <Settings />
            </PrivateRoute>
          }
        />

        {/* Teacher Routes */}
        <Route
          path="/teacher/dashboard"
          element={
            <PrivateRoute allowedRoles={['teacher']}>
              <TeacherDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/teacher/classes"
          element={
            <PrivateRoute allowedRoles={['teacher']}>
              <TeacherClasses />
            </PrivateRoute>
          }
        />
        <Route
          path="/teacher/students"
          element={
            <PrivateRoute allowedRoles={['teacher']}>
              <Students />
            </PrivateRoute>
          }
        />
        <Route
          path="/teacher/schedule"
          element={
            <PrivateRoute allowedRoles={['teacher']}>
              <TeacherClasses />
            </PrivateRoute>
          }
        />
        <Route
          path="/teacher/profile"
          element={
            <PrivateRoute allowedRoles={['teacher']}>
              <Settings />
            </PrivateRoute>
          }
        />

        {/* Student Routes */}
        <Route
          path="/student/dashboard"
          element={
            <PrivateRoute allowedRoles={['student']}>
              <StudentDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/student/classes"
          element={
            <PrivateRoute allowedRoles={['student']}>
              <StudentClasses />
            </PrivateRoute>
          }
        />
        <Route
          path="/student/schedule"
          element={
            <PrivateRoute allowedRoles={['student']}>
              <StudentClasses />
            </PrivateRoute>
          }
        />
        <Route
          path="/student/payments"
          element={
            <PrivateRoute allowedRoles={['student']}>
              <StudentPayments />
            </PrivateRoute>
          }
        />
        <Route
          path="/student/profile"
          element={
            <PrivateRoute allowedRoles={['student']}>
              <Settings />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;