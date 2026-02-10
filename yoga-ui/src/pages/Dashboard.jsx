// src/pages/Dashboard.jsx
import React from 'react';
import { MdBarChart } from 'react-icons/md';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import StatCard from '../components/StatCard';
import './Dashboard.css';

function Dashboard() {
    const stats = [
        {
            title: 'Total Students',
            value: '1,247',
            change: '+12.5%',
            trend: 'up',
            icon: '👥',
            color: '#4CAF50',
            details: 'Active members'
        },
        {
            title: 'Monthly Revenue',
            value: '$28,450',
            change: '+8.2%',
            trend: 'up',
            icon: '💰',
            color: '#2196F3',
            details: 'This month'
        },
        {
            title: 'Class Attendance',
            value: '94%',
            change: '+3.1%',
            trend: 'up',
            icon: '📊',
            color: '#9C27B0',
            details: 'Average rate'
        },
        {
            title: 'Upcoming Classes',
            value: '18',
            change: 'Today',
            trend: 'neutral',
            icon: '📅',
            color: '#FF9800',
            details: 'Scheduled'
        }
    ];

    return (
        <div className="dashboard-container">
            <Sidebar />
            <div className="main-content">
                <Topbar />
                <div className="content-wrapper">
                    {/* Header */}
                    <div className="page-header">
                        <div>
                            <h1>Dashboard Overview</h1>
                            <p className="page-subtitle">Welcome back! Here's what's happening with your studio today.</p>
                        </div>
                        <button className="view-reports-btn">
                            <MdBarChart />
                            View Full Reports
                        </button>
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
                        {/* Left Column - Chart */}
                        <div className="chart-container">
                            <div className="chart-header">
                                <h3>Revenue Overview</h3>
                                <select className="period-select">
                                    <option>Last 30 days</option>
                                    <option>Last 90 days</option>
                                    <option>This year</option>
                                </select>
                            </div>
                            <div className="chart-placeholder">
                                📈 Revenue Chart Placeholder
                            </div>
                            <p className="chart-note">
                                Hover over chart for detailed information
                            </p>
                        </div>

                        {/* Right Column - Sidebar Widgets */}
                        <div className="right-sidebar">
                            {/* Upcoming Classes Widget */}
                            <div className="chart-container">
                                <div className="chart-header">
                                    <h3>Upcoming Classes</h3>
                                </div>
                                <div>
                                    {[
                                        { time: '08:00 AM', class: 'Morning Vinyasa', instructor: 'Sarah Chen' },
                                        { time: '10:00 AM', class: 'Hot Yoga', instructor: 'Marcus Lee' },
                                        { time: '04:30 PM', class: 'Yin & Restorative', instructor: 'Elena Rodriguez' },
                                        { time: '06:30 PM', class: 'Power Flow', instructor: 'David Park' },
                                    ].map((cls, idx) => (
                                        <div key={idx} className="class-item">
                                            <div className="class-time">
                                                {cls.time}
                                            </div>
                                            <div className="class-details">
                                                <div className="class-name">{cls.class}</div>
                                                <div className="class-instructor">{cls.instructor}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Recent Activity Widget */}
                            <div className="chart-container">
                                <div className="chart-header">
                                    <h3>Recent Activity</h3>
                                </div>
                                <div className="activity-list">
                                    {[
                                        { icon: '✅', text: 'John renewed membership', time: '2 hours ago' },
                                        { icon: '👤', text: 'New student registered', time: '4 hours ago' },
                                        { icon: '💰', text: 'Payment received', time: 'Yesterday' },
                                        { icon: '📅', text: 'Class scheduled', time: '2 days ago' },
                                    ].map((activity, idx) => (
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
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="quick-stats">
                        <div className="stat-item">
                            <div className="stat-icon">⏱️</div>
                            <div className="stat-content">
                                <h4>Average Session</h4>
                                <p>68 minutes</p>
                            </div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon">📈</div>
                            <div className="stat-content">
                                <h4>New Students</h4>
                                <p>42 this month</p>
                            </div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon">👥</div>
                            <div className="stat-content">
                                <h4>Renewal Rate</h4>
                                <p>92% retention</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;