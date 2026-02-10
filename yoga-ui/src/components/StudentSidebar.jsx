// src/components/StudentSidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    MdDashboard,
    MdEvent,
    MdSchedule,
    MdPayment,
    MdPerson,
    MdExitToApp
} from 'react-icons/md';
import './Sidebar.css';

function StudentSidebar() {
    const navItems = [
        { path: '/student/dashboard', icon: <MdDashboard />, label: 'Dashboard' },
        { path: '/student/classes', icon: <MdEvent />, label: 'My Classes' },
        { path: '/student/schedule', icon: <MdSchedule />, label: 'Schedule' },
        { path: '/student/payments', icon: <MdPayment />, label: 'Payments' },
        { path: '/student/profile', icon: <MdPerson />, label: 'Profile' },
    ];

    const handleLogout = () => {
        localStorage.removeItem('user');
        window.location.href = '/';
    };

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <div className="logo-icon">🧘</div>
                    <div>
                        <h2>YogaFlow Pro</h2>
                        <p className="logo-subtitle">Student Portal</p>
                    </div>
                </div>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `nav-item ${isActive ? 'active' : ''}`
                        }
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <div className="user-avatar">ST</div>
                    <div className="user-info">
                        <h4>Student User</h4>
                        <p>student@yogaflow.com</p>
                    </div>
                </div>
                <button className="logout-btn" onClick={handleLogout}>
                    <MdExitToApp />
                    Logout
                </button>
            </div>
        </aside>
    );
}

export default StudentSidebar;
