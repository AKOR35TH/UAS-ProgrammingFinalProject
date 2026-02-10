// src/components/TeacherSidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    MdDashboard,
    MdClass,
    MdPeople,
    MdSchedule,
    MdPerson,
    MdExitToApp
} from 'react-icons/md';
import './Sidebar.css';

function TeacherSidebar() {
    const navItems = [
        { path: '/teacher/dashboard', icon: <MdDashboard />, label: 'Dashboard' },
        { path: '/teacher/classes', icon: <MdClass />, label: 'My Classes' },
        { path: '/teacher/students', icon: <MdPeople />, label: 'Students' },
        { path: '/teacher/schedule', icon: <MdSchedule />, label: 'Schedule' },
        { path: '/teacher/profile', icon: <MdPerson />, label: 'Profile' },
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
                        <p className="logo-subtitle">Teacher Portal</p>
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
                    <div className="user-avatar">TC</div>
                    <div className="user-info">
                        <h4>Teacher User</h4>
                        <p>teacher@yogaflow.com</p>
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

export default TeacherSidebar;
