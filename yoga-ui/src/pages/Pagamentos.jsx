
import React from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

const Pagamentos = () => {
    return (
        <div className="app-container">
            <Sidebar />
            <main className="main-content">
                <Topbar />
                <div className="content-wrapper">
                    <div className="page-header">
                        <h1>Pagamentos (Payments)</h1>
                        <p>Payments management placeholder.</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Pagamentos;
