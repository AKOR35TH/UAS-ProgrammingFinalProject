// src/pages/TeacherClasses.jsx
import React, { useState, useEffect } from 'react';
import TeacherSidebar from '../components/TeacherSidebar';
import Topbar from '../components/Topbar';
import { MdSchedule, MdPeople } from 'react-icons/md';

function TeacherClasses() {
    const [classes, setClasses] = useState([]);

    useEffect(() => {
        const savedClasses = localStorage.getItem('yogaClasses');
        if (savedClasses) {
            setClasses(JSON.parse(savedClasses));
        }
    }, []);

    // For demo purposes, show all classes or filter by "Teacher User" if we had real auth
    // const teacherName = JSON.parse(localStorage.getItem('user'))?.name;
    // const myClasses = classes.filter(c => c.instructor === teacherName);

    return (
        <div className="dashboard-container">
            <TeacherSidebar />
            <div className="main-content">
                <Topbar />
                <div className="content-wrapper">
                    <div className="page-header">
                        <h1>My Schedule</h1>
                        <p className="page-subtitle">View your assigned classes and student enrollments</p>
                    </div>

                    <div className="classes-grid">
                        {classes.map(classItem => (
                            <div key={classItem.id} className="class-card">
                                <div className="class-card-header">
                                    <h3>{classItem.name}</h3>
                                    <span className="day-badge">{classItem.day}</span>
                                </div>
                                <div className="class-info">
                                    <div className="info-item">
                                        <MdSchedule /> {classItem.time} ({classItem.duration} min)
                                    </div>
                                    <div className="info-item">
                                        <MdPeople /> {classItem.enrolled} / {classItem.capacity} Students
                                    </div>
                                </div>
                                <p className="class-description">{classItem.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TeacherClasses;
