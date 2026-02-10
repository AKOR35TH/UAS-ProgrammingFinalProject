// src/pages/StudentClasses.jsx - Student Class Enrollment
import React, { useState, useEffect } from 'react';
import { MdCheckCircle, MdEventAvailable, MdPeople, MdSchedule, MdCancel } from 'react-icons/md';
import StudentSidebar from '../components/StudentSidebar';
import Topbar from '../components/Topbar';
import './StudentClasses.css';

function StudentClasses() {
    const [classes, setClasses] = useState([]);
    const [enrolledClasses, setEnrolledClasses] = useState([]);
    const [filterDay, setFilterDay] = useState('All');

    // Load classes from localStorage
    useEffect(() => {
        const savedClasses = localStorage.getItem('yogaClasses');
        if (savedClasses) {
            setClasses(JSON.parse(savedClasses));
        }

        const savedEnrollments = localStorage.getItem('studentEnrollments');
        if (savedEnrollments) {
            setEnrolledClasses(JSON.parse(savedEnrollments));
        }
    }, []);

    // Save enrollments when changed
    useEffect(() => {
        localStorage.setItem('studentEnrollments', JSON.stringify(enrolledClasses));
    }, [enrolledClasses]);

    const isEnrolled = (classId) => {
        return enrolledClasses.includes(classId);
    };

    const handleEnroll = (classId) => {
        const classItem = classes.find(c => c.id === classId);
        if (classItem && classItem.enrolled < parseInt(classItem.capacity)) {
            setEnrolledClasses([...enrolledClasses, classId]);

            // Update class enrolled count
            const updatedClasses = classes.map(c =>
                c.id === classId ? { ...c, enrolled: c.enrolled + 1 } : c
            );
            setClasses(updatedClasses);
            localStorage.setItem('yogaClasses', JSON.stringify(updatedClasses));
        }
    };

    const handleUnenroll = (classId) => {
        setEnrolledClasses(enrolledClasses.filter(id => id !== classId));

        // Update class enrolled count
        const updatedClasses = classes.map(c =>
            c.id === classId ? { ...c, enrolled: Math.max(0, c.enrolled - 1) } : c
        );
        setClasses(updatedClasses);
        localStorage.setItem('yogaClasses', JSON.stringify(updatedClasses));
    };

    const filteredClasses = filterDay === 'All'
        ? classes
        : classes.filter(c => c.day === filterDay);

    const myEnrolledClasses = classes.filter(c => enrolledClasses.includes(c.id));

    return (
        <div className="dashboard-container">
            <StudentSidebar />
            <div className="main-content">
                <Topbar />
                <div className="content-wrapper">
                    {/* Header */}
                    <div className="page-header">
                        <div>
                            <h1>Browse Classes</h1>
                            <p className="page-subtitle">Find and enroll in yoga classes</p>
                        </div>
                    </div>

                    {/* My Enrolled Classes */}
                    {myEnrolledClasses.length > 0 && (
                        <div className="enrolled-section">
                            <h2 className="section-title">My Enrolled Classes ({myEnrolledClasses.length})</h2>
                            <div className="enrolled-grid">
                                {myEnrolledClasses.map(classItem => (
                                    <div key={classItem.id} className="enrolled-card">
                                        <div className="enrolled-badge-tag">Enrolled</div>
                                        <h3>{classItem.name}</h3>
                                        <div className="class-meta">
                                            <span><MdSchedule /> {classItem.day}, {classItem.time}</span>
                                            <span>{classItem.duration} min</span>
                                        </div>
                                        <p className="instructor">with {classItem.instructor}</p>
                                        <button
                                            className="unenroll-btn"
                                            onClick={() => handleUnenroll(classItem.id)}
                                        >
                                            <MdCancel />
                                            Unenroll
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Filter */}
                    <div className="filter-section">
                        <h2 className="section-title">Available Classes</h2>
                        <div className="day-filters">
                            {['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                                <button
                                    key={day}
                                    className={`filter-btn ${filterDay === day ? 'active' : ''}`}
                                    onClick={() => setFilterDay(day)}
                                >
                                    {day}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Available Classes Grid */}
                    <div className="classes-grid">
                        {filteredClasses.map(classItem => {
                            const enrolled = isEnrolled(classItem.id);
                            const isFull = classItem.enrolled >= parseInt(classItem.capacity);
                            const availableSpots = parseInt(classItem.capacity) - classItem.enrolled;

                            return (
                                <div key={classItem.id} className={`class-card ${enrolled ? 'enrolled-class' : ''}`}>
                                    {enrolled && <div className="enrolled-indicator"><MdCheckCircle /> Enrolled</div>}

                                    <div className="class-card-header">
                                        <h3>{classItem.name}</h3>
                                        <span className="day-badge">{classItem.day}</span>
                                    </div>

                                    <div className="class-info">
                                        <div className="info-item">
                                            <MdSchedule className="info-icon" />
                                            <span>{classItem.time}</span>
                                        </div>
                                        <div className="info-item">
                                            <MdEventAvailable className="info-icon" />
                                            <span>{classItem.duration} minutes</span>
                                        </div>
                                        <div className="info-item">
                                            <MdPeople className="info-icon" />
                                            <span>{availableSpots} spots left</span>
                                        </div>
                                    </div>

                                    <p className="class-instructor">Instructor: <strong>{classItem.instructor}</strong></p>

                                    {classItem.description && (
                                        <p className="class-description">{classItem.description}</p>
                                    )}

                                    {enrolled ? (
                                        <button
                                            className="enrolled-status-btn"
                                            onClick={() => handleUnenroll(classItem.id)}
                                        >
                                            <MdCancel />
                                            Unenroll
                                        </button>
                                    ) : (
                                        <button
                                            className={`enroll-btn ${isFull ? 'full' : ''}`}
                                            onClick={() => handleEnroll(classItem.id)}
                                            disabled={isFull}
                                        >
                                            {isFull ? 'Class Full' : 'Enroll Now'}
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {filteredClasses.length === 0 && (
                        <div className="no-classes">
                            <p>No classes available for {filterDay}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default StudentClasses;
