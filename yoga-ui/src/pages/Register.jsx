// src/pages/Register.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MdMail, MdLock, MdPerson, MdFitnessCenter, MdPhone, MdCake, MdWc } from 'react-icons/md';
import './Login.css';

function Register() {
    const [step, setStep] = useState(1); // Multi-step form
    const [formData, setFormData] = useState({
        // Step 1: Account Info
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'student',

        // Step 2: Personal Details
        age: '',
        sex: '',
        phone: '',

        // Step 3: Emergency Contact & Preferences
        emergencyName: '',
        emergencyPhone: '',
        emergencyRelationship: '',
        classTypes: [],
        experienceLevel: 'beginner',
        medicalInfo: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (type === 'checkbox') {
            // Handle class types checkboxes
            setFormData(prev => ({
                ...prev,
                classTypes: checked
                    ? [...prev.classTypes, value]
                    : prev.classTypes.filter(t => t !== value)
            }));
        } else {
            setFormData({
                ...formData,
                [name]: value
            });
        }
    };

    const validateStep1 = () => {
        if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
            setError('Please fill in all fields');
            return false;
        }
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return false;
        }
        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return false;
        }
        return true;
    };

    const validateStep2 = () => {
        if (!formData.age || !formData.sex || !formData.phone) {
            setError('Please fill in all required fields');
            return false;
        }
        if (formData.age < 13 || formData.age > 100) {
            setError('Please enter a valid age');
            return false;
        }
        return true;
    };

    const handleNext = () => {
        setError('');
        if (step === 1 && validateStep1()) {
            setStep(2);
        } else if (step === 2 && validateStep2()) {
            setStep(3);
        }
    };

    const handleBack = () => {
        setError('');
        setStep(step - 1);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Validate emergency contact
        if (!formData.emergencyName || !formData.emergencyPhone || !formData.emergencyRelationship) {
            setError('Please fill in emergency contact information');
            setLoading(false);
            return;
        }

        setTimeout(() => {
            // Create student profile
            const studentProfile = {
                id: Date.now().toString(),
                name: formData.name,
                email: formData.email,
                password: formData.password, // In real app, this would be hashed
                role: formData.role,
                age: parseInt(formData.age),
                sex: formData.sex,
                phone: formData.phone,
                emergencyContact: {
                    name: formData.emergencyName,
                    phone: formData.emergencyPhone,
                    relationship: formData.emergencyRelationship
                },
                preferences: {
                    classTypes: formData.classTypes,
                    experienceLevel: formData.experienceLevel
                },
                medicalInfo: formData.medicalInfo,
                enrolledClasses: [],
                status: 'active',
                registeredDate: new Date().toISOString()
            };

            // Store in students array
            const existingStudents = JSON.parse(localStorage.getItem('students') || '[]');
            existingStudents.push(studentProfile);
            localStorage.setItem('students', JSON.stringify(existingStudents));

            // Auto-login
            const dashboardPath =
                formData.role === 'admin' ? '/dashboard' :
                    formData.role === 'teacher' ? '/teacher/dashboard' :
                        '/student/dashboard';

            localStorage.setItem('user', JSON.stringify({
                id: studentProfile.id,
                email: formData.email,
                name: formData.name,
                role: formData.role
            }));

            navigate(dashboardPath);
            setLoading(false);
        }, 1000);
    };

    const classTypeOptions = ['Vinyasa', 'Hatha', 'Ashtanga', 'Yin', 'Power', 'Restorative'];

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
                        Join our yoga community and start your wellness journey today
                    </p>

                    {/* Progress Indicator */}
                    <div style={{ marginTop: '2rem' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                            <div style={{
                                flex: 1,
                                height: '4px',
                                background: step >= 1 ? 'var(--primary-500)' : 'rgba(255,255,255,0.2)',
                                borderRadius: '2px',
                                transition: 'background 0.3s'
                            }} />
                            <div style={{
                                flex: 1,
                                height: '4px',
                                background: step >= 2 ? 'var(--primary-500)' : 'rgba(255,255,255,0.2)',
                                borderRadius: '2px',
                                transition: 'background 0.3s'
                            }} />
                            <div style={{
                                flex: 1,
                                height: '4px',
                                background: step >= 3 ? 'var(--primary-500)' : 'rgba(255,255,255,0.2)',
                                borderRadius: '2px',
                                transition: 'background 0.3s'
                            }} />
                        </div>
                        <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                            Step {step} of 3: {
                                step === 1 ? 'Account Information' :
                                    step === 2 ? 'Personal Details' :
                                        'Emergency Contact & Preferences'
                            }
                        </p>
                    </div>

                    <div className="features-list">
                        <div className="feature">
                            <div className="feature-icon">📊</div>
                            <span>Track Your Progress</span>
                        </div>
                        <div className="feature">
                            <div className="feature-icon">👥</div>
                            <span>Expert Instructors</span>
                        </div>
                        <div className="feature">
                            <div className="feature-icon">📅</div>
                            <span>Flexible Scheduling</span>
                        </div>
                        <div className="feature">
                            <div className="feature-icon">🏆</div>
                            <span>Achievement System</span>
                        </div>
                    </div>
                </div>

                {/* Right Panel - Registration Form */}
                <div className="login-form-container">
                    <div className="form-header">
                        <h2>Create Account</h2>
                        <p>Join YogaFlow Pro today</p>
                    </div>

                    <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }} className="login-form">
                        {error && (
                            <div className="error-message">
                                <span className="error-icon">⚠️</span>
                                {error}
                            </div>
                        )}

                        {/* Step 1: Account Information */}
                        {step === 1 && (
                            <>
                                <div className="input-group">
                                    <label>Full Name</label>
                                    <div className="input-wrapper">
                                        <MdPerson className="input-icon" />
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="John Doe"
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label>Email Address</label>
                                    <div className="input-wrapper">
                                        <MdMail className="input-icon" />
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="you@example.com"
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label>I want to register as</label>
                                    <select
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        className="form-input"
                                        style={{ paddingLeft: '15px' }}
                                    >
                                        <option value="student">Student</option>
                                        <option value="teacher">Teacher</option>
                                        <option value="admin">Administrator</option>
                                    </select>
                                </div>

                                <div className="input-group">
                                    <label>Password</label>
                                    <div className="input-wrapper">
                                        <MdLock className="input-icon" />
                                        <input
                                            type="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="••••••••"
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label>Confirm Password</label>
                                    <div className="input-wrapper">
                                        <MdLock className="input-icon" />
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="••••••••"
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Step 2: Personal Details */}
                        {step === 2 && (
                            <>
                                <div className="input-group">
                                    <label>Age</label>
                                    <div className="input-wrapper">
                                        <MdCake className="input-icon" />
                                        <input
                                            type="number"
                                            name="age"
                                            value={formData.age}
                                            onChange={handleChange}
                                            placeholder="25"
                                            className="form-input"
                                            min="13"
                                            max="100"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label>Sex</label>
                                    <div className="input-wrapper">
                                        <MdWc className="input-icon" />
                                        <select
                                            name="sex"
                                            value={formData.sex}
                                            onChange={handleChange}
                                            className="form-input"
                                            required
                                        >
                                            <option value="">Select...</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label>Phone Number</label>
                                    <div className="input-wrapper">
                                        <MdPhone className="input-icon" />
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+1 (555) 123-4567"
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Step 3: Emergency Contact & Preferences */}
                        {step === 3 && (
                            <>
                                <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                                    Emergency Contact
                                </h3>

                                <div className="input-group">
                                    <label>Contact Name</label>
                                    <input
                                        type="text"
                                        name="emergencyName"
                                        value={formData.emergencyName}
                                        onChange={handleChange}
                                        placeholder="Jane Doe"
                                        className="form-input"
                                        style={{ paddingLeft: '15px' }}
                                        required
                                    />
                                </div>

                                <div className="input-group">
                                    <label>Contact Phone</label>
                                    <input
                                        type="tel"
                                        name="emergencyPhone"
                                        value={formData.emergencyPhone}
                                        onChange={handleChange}
                                        placeholder="+1 (555) 987-6543"
                                        className="form-input"
                                        style={{ paddingLeft: '15px' }}
                                        required
                                    />
                                </div>

                                <div className="input-group">
                                    <label>Relationship</label>
                                    <input
                                        type="text"
                                        name="emergencyRelationship"
                                        value={formData.emergencyRelationship}
                                        onChange={handleChange}
                                        placeholder="Spouse, Parent, Sibling, etc."
                                        className="form-input"
                                        style={{ paddingLeft: '15px' }}
                                        required
                                    />
                                </div>

                                <h3 style={{ fontSize: '1rem', marginTop: '1.5rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                                    Yoga Preferences
                                </h3>

                                <div className="input-group">
                                    <label>Experience Level</label>
                                    <select
                                        name="experienceLevel"
                                        value={formData.experienceLevel}
                                        onChange={handleChange}
                                        className="form-input"
                                        style={{ paddingLeft: '15px' }}
                                    >
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced</option>
                                    </select>
                                </div>

                                <div className="input-group">
                                    <label>Interested Class Types</label>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.5rem' }}>
                                        {classTypeOptions.map(type => (
                                            <label key={type} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                                                <input
                                                    type="checkbox"
                                                    value={type}
                                                    checked={formData.classTypes.includes(type)}
                                                    onChange={handleChange}
                                                />
                                                {type}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label>Medical Info (Optional)</label>
                                    <textarea
                                        name="medicalInfo"
                                        value={formData.medicalInfo}
                                        onChange={handleChange}
                                        placeholder="Any injuries, conditions, or concerns we should know about..."
                                        className="form-input"
                                        style={{ paddingLeft: '15px', minHeight: '80px', resize: 'vertical' }}
                                    />
                                </div>
                            </>
                        )}

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                            {step > 1 && (
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="submit-button"
                                    style={{ background: 'var(--gray-200)', color: 'var(--text-primary)' }}
                                >
                                    Back
                                </button>
                            )}
                            <button
                                type="submit"
                                className="submit-button"
                                disabled={loading}
                                style={{ flex: 1 }}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner"></span>
                                        Creating account...
                                    </>
                                ) : step === 3 ? 'Create Account' : 'Next'}
                            </button>
                        </div>
                    </form>

                    <div className="login-footer">
                        <p>
                            Already have an account?{' '}
                            <Link to="/" className="signup-link">Sign in</Link>
                        </p>
                        <p className="copyright">© 2024 YogaFlow Pro. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
