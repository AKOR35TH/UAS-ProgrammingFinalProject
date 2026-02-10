// src/pages/StudentPayments.jsx
import React from 'react';
import StudentSidebar from '../components/StudentSidebar';
import Topbar from '../components/Topbar';

function StudentPayments() {
    return (
        <div className="dashboard-container">
            <StudentSidebar />
            <div className="main-content">
                <Topbar />
                <div className="content-wrapper">
                    <div className="page-header">
                        <h1>My Payments</h1>
                        <p className="page-subtitle">View your payment history and membership status</p>
                    </div>

                    <div className="coming-soon-card" style={{
                        padding: '2rem',
                        background: 'var(--surface)',
                        borderRadius: 'var(--radius-xl)',
                        textAlign: 'center',
                        color: 'var(--text-secondary)'
                    }}>
                        <h3>Payment History Empty</h3>
                        <p>No transactions found for your account.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StudentPayments;
