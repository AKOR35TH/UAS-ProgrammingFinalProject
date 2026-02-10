// src/pages/Reports.jsx
import React from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { MdTrendingUp, MdPeople, MdAttachMoney, MdEventAvailable } from 'react-icons/md';
import './PageTemplate.css';

function Reports() {
    const stats = [
        { icon: <MdPeople />, label: 'Total Students', value: '156', trend: '+12%' },
        { icon: <MdEventAvailable />, label: 'Active Classes', value: '24', trend: '+3' },
        { icon: <MdAttachMoney />, label: 'Monthly Revenue', value: '$12,450', trend: '+8%' },
        { icon: <MdTrendingUp />, label: 'Attendance Rate', value: '87%', trend: '+5%' }
    ];

    return (
        <div className="dashboard-container">
            <Sidebar />
            <div className="main-content">
                <Topbar />
                <div className="content-wrapper">
                    <div className="page-header">
                        <h1>Reports & Analytics</h1>
                        <p className="page-subtitle">View comprehensive reports and insights</p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '1.5rem',
                        marginBottom: '2rem'
                    }}>
                        {stats.map((stat, index) => (
                            <div key={index} style={{
                                background: 'var(--surface)',
                                padding: '1.5rem',
                                borderRadius: 'var(--radius-xl)',
                                border: '1px solid var(--border-color)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem'
                            }}>
                                <div style={{
                                    fontSize: '2rem',
                                    background: 'var(--primary-100)',
                                    color: 'var(--primary-600)',
                                    width: '56px',
                                    height: '56px',
                                    borderRadius: 'var(--radius-lg)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                                        {stat.label}
                                    </p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                                        {stat.value}
                                    </p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--success)' }}>
                                        {stat.trend}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{
                        background: 'var(--surface)',
                        padding: '2rem',
                        borderRadius: 'var(--radius-xl)',
                        border: '1px solid var(--border-color)',
                        textAlign: 'center'
                    }}>
                        <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>📊 Detailed Reports Coming Soon</h3>
                        <p style={{ color: 'var(--text-tertiary)' }}>
                            Advanced analytics, charts, and downloadable reports will be available here.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Reports;
