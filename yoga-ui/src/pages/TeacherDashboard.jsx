// src/pages/TeacherDashboard.jsx
import React from 'react';
import { MdAssignment, MdCheckCircle } from 'react-icons/md';
import TeacherSidebar from '../components/TeacherSidebar';
import Topbar from '../components/Topbar';
import StatCard from '../components/StatCard';
import './Dashboard.css';

function TeacherDashboard() {
    const stats = [
        {
            title: 'Total Classes',
            value: '18',
            change: 'This week',
            trend: 'neutral',
            icon: '📚',
            color: '#4CAF50',
            details: 'Scheduled'
        },
        {
            title: 'Total Students',
            value: '156',
            change: '+12 this month',
            trend: 'up',
            icon: '👥',
            color: '#2196F3',
            details: 'Active students'
        },
        {
            title: 'Attendance Rate',
            value: '92%',
            change: '+3%',
            trend: 'up',
            icon: '✅',
            color: '#9C27B0',
            details: 'Average'
        },
        {
            title: 'Next Class',
            value: 'Today',
            change: '4:30 PM',
            trend: 'neutral',
            icon: '⏰',
            color: '#FF9800',
            details: 'Vinyasa Flow'
        }
    ];

    const todaysClasses = [
        { time: '08:00 AM', class: 'Morning Vinyasa', students: 15, capacity: 20 },
        { time: '10:00 AM', class: 'Hot Yoga', students: 12, capacity: 15 },
        { time: '04:30 PM', class: 'Vinyasa Flow', students: 18, capacity: 20 },
        { time: '06:30 PM', class: 'Power Flow', students: 20, capacity: 20 },
    ];

    const recentStudents = [
        { name: 'John Smith', status: 'Active', lastClass: 'Yesterday' },
        { name: 'Emma Wilson', status: 'Active', lastClass: 'Today' },
        { name: 'Michael Brown', status: 'New', lastClass: '2 days ago' },
        { name: 'Sarah Davis', status: 'Active', lastClass: 'Today' },
    ];

    return (
        <div className="dashboard-container">
            <TeacherSidebar />
            <div className="main-content">
                <Topbar />
                <div className="content-wrapper">
                    {/* Header */}
                    <div className="page-header">
                        <div>
                            <h1>Teacher Dashboard</h1>
                            <p className="page-subtitle">Welcome back! Here's your teaching overview.</p>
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
                        {/* Left Column - Today's Classes */}
                        <div className="chart-container">
                            <div className="chart-header">
                                <h3>Today's Classes</h3>
                            </div>
                            <div>
                                {todaysClasses.map((cls, idx) => (
                                    <div key={idx} className="class-item">
                                        <div className="class-time">
                                            {cls.time}
                                        </div>
                                        <div className="class-details">
                                            <div className="class-name">{cls.class}</div>
                                            <div className="class-instructor">
                                                {cls.students}/{cls.capacity} students enrolled
                                            </div>
                                        </div>
                                        <button
                                            style={{
                                                padding: '8px 16px',
                                                background: '#667eea',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '6px',
                                                fontSize: '12px',
                                                cursor: 'pointer',
                                                fontWeight: '600'
                                            }}
                                        >
                                            Take Attendance
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Column - Student Roster & Actions */}
                        <div className="right-sidebar">
                            <div className="chart-container">
                                <div className="chart-header">
                                    <h3>Recent Students</h3>
                                </div>
                                <div className="activity-list">
                                    {recentStudents.map((student, idx) => (
                                        <div key={idx} className="activity-item">
                                            <div className="activity-icon">
                                                {student.status === 'New' ? '🆕' : '👤'}
                                            </div>
                                            <div className="activity-details">
                                                <div className="activity-text">{student.name}</div>
                                                <div className="activity-time">Last class: {student.lastClass}</div>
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
                                        <MdAssignment />
                                        View Full Schedule
                                    </button>
                                    <button className="view-reports-btn" style={{ width: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                                        <MdCheckCircle />
                                        Mark Attendance
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Teaching Stats */}
                    <div className="quick-stats">
                        <div className="stat-item">
                            <div className="stat-icon">📊</div>
                            <div className="stat-content">
                                <h4>Classes This Month</h4>
                                <p>72 taught</p>
                            </div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon">⭐</div>
                            <div className="stat-content">
                                <h4>Average Rating</h4>
                                <p>4.9/5.0</p>
                            </div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon">🏆</div>
                            <div className="stat-content">
                                <h4>Most Popular</h4>
                                <p>Vinyasa Flow</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TeacherDashboard;
