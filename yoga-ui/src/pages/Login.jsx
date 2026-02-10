// src/pages/Login.jsx - Updated English Version
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MdMail, MdLock, MdFitnessCenter } from 'react-icons/md';
import './Login.css';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Simple validation
        if (!email || !password) {
            setError('Please fill in all fields');
            setLoading(false);
            return;
        }

        // Mock authentication with multiple roles
        setTimeout(() => {
            let userRole = null;
            let userName = null;
            let dashboardPath = null;

            // Check credentials and determine role
            if (email === 'admin@yogaflow.com' && password === 'password123') {
                userRole = 'admin';
                userName = 'Admin User';
                dashboardPath = '/dashboard';
            } else if (email === 'teacher@yogaflow.com' && password === 'password123') {
                userRole = 'teacher';
                userName = 'Teacher User';
                dashboardPath = '/teacher/dashboard';
            } else if (email === 'student@yogaflow.com' && password === 'password123') {
                userRole = 'student';
                userName = 'Student User';
                dashboardPath = '/student/dashboard';
            }

            if (userRole) {
                localStorage.setItem('user', JSON.stringify({
                    email,
                    name: userName,
                    role: userRole
                }));
                navigate(dashboardPath);
            } else {
                setError('Invalid credentials. Try: admin@yogaflow.com, teacher@yogaflow.com, or student@yogaflow.com with password: password123');
            }
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="login-page">
            <div className="login-container">
                {/* Left Panel - Branding */}
                <div className="login-branding">
                    <div className="brand-logo">
                        <MdFitnessCenter className="logo-icon" />
                        <h1>YogaFlow Pro</h1>
                    </div>
                    <p className="brand-tagline">
                        Streamline your yoga studio management with our all-in-one platform
                    </p>
                    <div className="features-list">
                        <div className="feature">
                            <div className="feature-icon">📊</div>
                            <span>Real-time Analytics</span>
                        </div>
                        <div className="feature">
                            <div className="feature-icon">👥</div>
                            <span>Student Management</span>
                        </div>
                        <div className="feature">
                            <div className="feature-icon">💰</div>
                            <span>Payment Processing</span>
                        </div>
                        <div className="feature">
                            <div className="feature-icon">📅</div>
                            <span>Class Scheduling</span>
                        </div>
                    </div>
                </div>

                {/* Right Panel - Login Form */}
                <div className="login-form-container">
                    <div className="form-header">
                        <h2>Welcome Back</h2>
                        <p>Sign in to your account</p>
                    </div>

                    <form onSubmit={handleSubmit} className="login-form">
                        {error && (
                            <div className="error-message">
                                <span className="error-icon">⚠️</span>
                                {error}
                            </div>
                        )}

                        <div className="input-group">
                            <label>Email Address</label>
                            <div className="input-wrapper">
                                <MdMail className="input-icon" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@studio.com"
                                    className="form-input"
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <div className="input-wrapper">
                                <MdLock className="input-icon" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="form-input"
                                    required
                                />
                            </div>
                            <a href="#" className="forgot-password">Forgot password?</a>
                        </div>

                        <button
                            type="submit"
                            className="submit-button"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner"></span>
                                    Signing in...
                                </>
                            ) : 'Sign In'}
                        </button>

                        <div className="demo-credentials">
                            <p className="demo-title">Demo Credentials</p>
                            <div className="credentials">
                                <span><strong>Admin:</strong> admin@yogaflow.com</span>
                                <span><strong>Teacher:</strong> teacher@yogaflow.com</span>
                                <span><strong>Student:</strong> student@yogaflow.com</span>
                                <span><strong>Password:</strong> password123</span>
                            </div>
                        </div>
                    </form>

                    <div className="login-footer">
                        <p>
                            Don't have an account?{' '}
                            <Link to="/register" className="signup-link">Create account</Link>
                        </p>
                        <p className="copyright">© 2024 YogaFlow Pro. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;