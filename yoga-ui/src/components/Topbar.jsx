// src/components/Topbar.jsx
import React from 'react';
import { MdNotifications, MdSearch, MdDateRange } from 'react-icons/md';
import { format } from 'date-fns';
import './Topbar.css';

function Topbar() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userName = user.name || 'User';
    const userInitials = userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    return (
        <header className="topbar">
            <div className="topbar-left">
                <div className="search-bar">
                    <MdSearch className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search students, classes, payments..."
                        className="search-input"
                    />
                </div>
            </div>

            <div className="topbar-right">
                <div className="date-display">
                    <MdDateRange className="date-icon" />
                    <span>{format(new Date(), 'EEEE, MMMM d, yyyy')}</span>
                </div>

                <button className="notification-btn">
                    <MdNotifications />
                    <span className="notification-badge">3</span>
                </button>

                <div className="topbar-user">
                    <div className="topbar-avatar">{userInitials}</div>
                    <div className="topbar-user-info">
                        <span className="topbar-user-name">{userName}</span>
                        <span className="topbar-user-role">{user.role || 'User'}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Topbar;