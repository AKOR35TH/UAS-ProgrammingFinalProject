// src/components/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    MdDashboard,
    MdPeople,
    MdCalendarToday,
    MdPayments,
    MdBarChart,
    MdSettings,
    MdExitToApp
} from 'react-icons/md';
import './Sidebar.css';

function Sidebar() {
    const navItems = [
        { path: '/dashboard', icon: <MdDashboard />, label: 'Dashboard' },
        { path: '/students', icon: <MdPeople />, label: 'Students' },
        { path: '/classes', icon: <MdCalendarToday />, label: 'Classes' },
        { path: '/payments', icon: <MdPayments />, label: 'Payments' },
        { path: '/reports', icon: <MdBarChart />, label: 'Reports' },
        { path: '/settings', icon: <MdSettings />, label: 'Settings' },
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
                        <p className="logo-subtitle">Studio Management</p>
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
                    <div className="user-avatar">AS</div>
                    <div className="user-info">
                        <h4>Admin User</h4>
                        <p>admin@yogaflow.com</p>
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

export default Sidebar;