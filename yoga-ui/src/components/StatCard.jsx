// src/components/Cards/StatCard.jsx
import React from 'react';
import { MdTrendingUp, MdTrendingDown } from 'react-icons/md';
import './StatCard.css';

function StatCard({ title, value, change, trend, icon, color, details }) {
    return (
        <div className="stat-card" style={{ borderLeft: `4px solid ${color}` }}>
            <div className="stat-header">
                <div className="stat-icon-wrapper" style={{ background: `${color}15`, color }}>
                    {icon}
                </div>
                <div className="trend-indicator">
                    {trend === 'up' ? (
                        <MdTrendingUp className="trend-up" />
                    ) : trend === 'down' ? (
                        <MdTrendingDown className="trend-down" />
                    ) : null}
                    <span className={`trend-text ${trend}`}>{change}</span>
                </div>
            </div>

            <div className="stat-content">
                <h3>{value}</h3>
                <p className="stat-title">{title}</p>
                <p className="stat-details">{details}</p>
            </div>
        </div>
    );
}

export default StatCard;