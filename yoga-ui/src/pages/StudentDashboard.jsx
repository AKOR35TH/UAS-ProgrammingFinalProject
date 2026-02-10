// src/pages/StudentDashboard.jsx
import React from 'react';
import { MdEventAvailable, MdCheckCircle, MdSchedule, MdAccountBalance } from 'react-icons/md';
import StudentSidebar from '../components/StudentSidebar';
import Topbar from '../components/Topbar';
import StatCard from '../components/StatCard';
import './Dashboard.css';

function StudentDashboard() {
    const stats = [
        {
            title: 'Classes This Month',
            value: '12',
            change: '+3 from last month',
            trend: 'up',
            icon: '📚',
            color: '#4CAF50',
            details: 'Attended'
        },
        {
            title: 'Attendance Rate',
            value: '94%',
            change: '+5%',
            trend: 'up',
            icon: '✅',
            color: '#2196F3',
            details: 'This semester'
        },
        {
            title: 'Next Class',
            value: 'Today',
            change: '4:30 PM',
            trend: 'neutral',
            icon: '⏰',
            color: '#FF9800',
            details: 'Vinyasa Flow'
        },
        {
            title: 'Payment Status',
            value: 'Paid',
            change: 'Valid until Mar 31',
            trend: 'neutral',
            icon: '💳',
            color: '#9C27B0',
            details: 'Monthly plan'
        }
    ];

    const upcomingClasses = [
        { time: '04:30 PM', class: 'Vinyasa Flow', instructor: 'Sarah Chen', date: 'Today' },
        { time: '06:00 PM', class: 'Yin Yoga', instructor: 'Elena Rodriguez', date: 'Tomorrow' },
        { time: '08:00 AM', class: 'Morning Flow', instructor: 'Marcus Lee', date: 'Wed, Feb 8' },
        { time: '05:00 PM', class: 'Power Yoga', instructor: 'David Park', date: 'Thu, Feb 9' },
    ];

    const recentActivity = [
        { icon: '✅', text: 'Attended Vinyasa Flow', time: 'Yesterday' },
        { icon: '📅', text: 'Booked Hot Yoga class', time: '2 days ago' },
        { icon: '💰', text: 'Payment processed', time: '5 days ago' },
        { icon: '👤', text: 'Profile updated', time: '1 week ago' },
    ];

    return (
        <div className="dashboard-container">
            <StudentSidebar />
            <div className="main-content">
                <Topbar />
                <div className="content-wrapper">
                    {/* Header */}
                    <div className="page-header">
                        <div>
                            <h1>Student Dashboard</h1>
                            <p className="page-subtitle">Welcome back! Here's your yoga journey overview.</p>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <StatCard
                                key={index}
                                title={stat.title}
                                value={stat.value}
                                change={stat.change}
                                trend={stat.trend}
                                icon={stat.icon}
                                color={stat.color}
                                details={stat.details}
                            />
                        ))}
                    </div>

                    {/* Main Content Grid */}
                    <div className="content-grid">
                        {/* Left Column - Upcoming Classes */}
                        <div className="chart-container">
                            <div className="chart-header">
                                <h3>Upcoming Classes</h3>
                            </div>
                            <div>
                                {upcomingClasses.map((cls, idx) => (
                                    <div key={idx} className="class-item">
                                        <div className="class-time">
                                            {cls.time}
                                        </div>
                                        <div className="class-details">
                                            <div className="class-name">{cls.class}</div>
                                            <div className="class-instructor">
                                                {cls.instructor} • {cls.date}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Column - Recent Activity */}
                        <div className="right-sidebar">
                            <div className="chart-container">
                                <div className="chart-header">
                                    <h3>Recent Activity</h3>
                                </div>
                                <div className="activity-list">
                                    {recentActivity.map((activity, idx) => (
                                        <div key={idx} className="activity-item">
                                            <div className="activity-icon">{activity.icon}</div>
                                            <div className="activity-details">
                                                <div className="activity-text">{activity.text}</div>
                                                <div className="activity-time">{activity.time}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="chart-container">
                                <div className="chart-header">
                                    <h3>Quick Actions</h3>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <button className="view-reports-btn" style={{ width: '100%' }}>
                                        <MdEventAvailable />
                                        Book a Class
                                    </button>
                                    <button className="view-reports-btn" style={{ width: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                                        <MdSchedule />
                                        View Full Schedule
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Class History */}
                    <div className="quick-stats">
                        <div className="stat-item">
                            <div className="stat-icon">📊</div>
                            <div className="stat-content">
                                <h4>Total Classes</h4>
                                <p>127 attended</p>
                            </div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon">🔥</div>
                            <div className="stat-content">
                                <h4>Current Streak</h4>
                                <p>7 days</p>
                            </div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon">⭐</div>
                            <div className="stat-content">
                                <h4>Favorite Class</h4>
                                <p>Vinyasa Flow</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StudentDashboard;
