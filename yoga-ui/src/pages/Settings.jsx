// src/pages/Settings.jsx
import React from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import './PageTemplate.css';

function Settings() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    return (
        <div className="dashboard-container">
            <Sidebar />
            <div className="main-content">
                <Topbar />
                <div className="content-wrapper">
                    <div className="page-header">
                        <h1>Settings</h1>
                        <p className="page-subtitle">Manage your account and application preferences</p>
                    </div>

                    <div className="settings-grid" style={{
                        display: 'grid',
                        gap: '1.5rem',
                        maxWidth: '800px'
                    }}>
                        <div style={{
                            background: 'var(--surface)',
                            padding: '1.5rem',
                            borderRadius: 'var(--radius-xl)',
                            border: '1px solid var(--border-color)'
                        }}>
                            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Profile Information</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Name</label>
                                    <p style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{user.name || 'Admin User'}</p>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Email</label>
                                    <p style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{user.email || 'admin@yogaflow.com'}</p>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Role</label>
                                    <p style={{ color: 'var(--text-primary)', fontWeight: 500, textTransform: 'capitalize' }}>{user.role || 'Admin'}</p>
                                </div>
                            </div>
                        </div>

                        <div style={{
                            background: 'var(--surface)',
                            padding: '1.5rem',
                            borderRadius: 'var(--radius-xl)',
                            border: '1px solid var(--border-color)'
                        }}>
                            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Preferences</h3>
                            <p style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>
                                Additional settings and preferences will be available here.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Settings;
