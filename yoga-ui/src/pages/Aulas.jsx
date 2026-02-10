// src/pages/Aulas.jsx - Admin Class Management
import React, { useState, useEffect } from 'react';
import { MdAdd, MdEdit, MdDelete, MdSearch, MdClose } from 'react-icons/md';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import './Aulas.css';

function Aulas() {
    const [classes, setClasses] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingClass, setEditingClass] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        instructor: '',
        day: 'Monday',
        time: '',
        duration: '',
        capacity: '',
        description: ''
    });

    // Load classes from localStorage
    useEffect(() => {
        const savedClasses = localStorage.getItem('yogaClasses');
        if (savedClasses) {
            setClasses(JSON.parse(savedClasses));
        } else {
            // Initial demo data
            const demoClasses = [
                { id: 1, name: 'Vinyasa Flow', instructor: 'Sarah Chen', day: 'Monday', time: '08:00', duration: '60', capacity: '20', enrolled: 15, description: 'Energizing morning flow' },
                { id: 2, name: 'Yin Yoga', instructor: 'Elena Rodriguez', day: 'Tuesday', time: '18:00', duration: '75', capacity: '15', enrolled: 12, description: 'Deep stretching and relaxation' },
                { id: 3, name: 'Power Yoga', instructor: 'Marcus Lee', day: 'Wednesday', time: '06:00', duration: '60', capacity: '20', enrolled: 18, description: 'Build strength and stamina' },
                { id: 4, name: 'Hot Yoga', instructor: 'David Park', day: 'Thursday', time: '19:00', duration: '90', capacity: '15', enrolled: 10, description: 'Heated room practice' },
            ];
            setClasses(demoClasses);
            localStorage.setItem('yogaClasses', JSON.stringify(demoClasses));
        }
    }, []);

    // Save classes to localStorage when changed
    useEffect(() => {
        if (classes.length > 0) {
            localStorage.setItem('yogaClasses', JSON.stringify(classes));
        }
    }, [classes]);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingClass) {
            // Update existing class
            setClasses(classes.map(cls =>
                cls.id === editingClass.id
                    ? { ...formData, id: cls.id, enrolled: cls.enrolled }
                    : cls
            ));
        } else {
            // Add new class
            const newClass = {
                ...formData,
                id: Date.now(),
                enrolled: 0
            };
            setClasses([...classes, newClass]);
        }

        // Reset form
        setFormData({ name: '', instructor: '', day: 'Monday', time: '', duration: '', capacity: '', description: '' });
        setEditingClass(null);
        setShowModal(false);
    };

    const handleEdit = (classItem) => {
        setEditingClass(classItem);
        setFormData(classItem);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this class?')) {
            setClasses(classes.filter(cls => cls.id !== id));
        }
    };

    const handleAddNew = () => {
        setEditingClass(null);
        setFormData({ name: '', instructor: '', day: 'Monday', time: '', duration: '', capacity: '', description: '' });
        setShowModal(true);
    };

    const filteredClasses = classes.filter(cls =>
        cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cls.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cls.day.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="dashboard-container">
            <Sidebar />
            <div className="main-content">
                <Topbar />
                <div className="content-wrapper">
                    {/* Header */}
                    <div className="page-header">
                        <div>
                            <h1>Class Management</h1>
                            <p className="page-subtitle">Create and manage yoga classes</p>
                        </div>
                        <button className="add-class-btn" onClick={handleAddNew}>
                            <MdAdd />
                            Add New Class
                        </button>
                    </div>

                    {/* Search Bar */}
                    <div className="class-search">
                        <MdSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search classes..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>

                    {/* Classes Table */}
                    <div className="table-container">
                        <table className="classes-table">
                            <thead>
                                <tr>
                                    <th>Class Name</th>
                                    <th>Instructor</th>
                                    <th>Day</th>
                                    <th>Time</th>
                                    <th>Duration</th>
                                    <th>Capacity</th>
                                    <th>Enrolled</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredClasses.map(classItem => (
                                    <tr key={classItem.id}>
                                        <td className="class-name-cell">
                                            <strong>{classItem.name}</strong>
                                        </td>
                                        <td>{classItem.instructor}</td>
                                        <td>{classItem.day}</td>
                                        <td>{classItem.time}</td>
                                        <td>{classItem.duration} min</td>
                                        <td>{classItem.capacity}</td>
                                        <td>
                                            <span className="enrolled-badge">
                                                {classItem.enrolled}/{classItem.capacity}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="action-buttons">
                                                <button
                                                    className="edit-btn"
                                                    onClick={() => handleEdit(classItem)}
                                                    title="Edit"
                                                >
                                                    <MdEdit />
                                                </button>
                                                <button
                                                    className="delete-btn"
                                                    onClick={() => handleDelete(classItem.id)}
                                                    title="Delete"
                                                >
                                                    <MdDelete />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {filteredClasses.length === 0 && (
                            <div className="no-results">
                                <p>No classes found</p>
                            </div>
                        )}
                    </div>

                    {/* Modal for Add/Edit */}
                    {showModal && (
                        <div className="modal-overlay" onClick={() => setShowModal(false)}>
                            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                                <div className="modal-header">
                                    <h2>{editingClass ? 'Edit Class' : 'Add New Class'}</h2>
                                    <button className="close-btn" onClick={() => setShowModal(false)}>
                                        <MdClose />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="class-form">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Class Name *</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                required
                                                placeholder="e.g., Vinyasa Flow"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Instructor *</label>
                                            <input
                                                type="text"
                                                name="instructor"
                                                value={formData.instructor}
                                                onChange={handleInputChange}
                                                required
                                                placeholder="e.g., Sarah Chen"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Day *</label>
                                            <select
                                                name="day"
                                                value={formData.day}
                                                onChange={handleInputChange}
                                                required
                                            >
                                                <option value="Monday">Monday</option>
                                                <option value="Tuesday">Tuesday</option>
                                                <option value="Wednesday">Wednesday</option>
                                                <option value="Thursday">Thursday</option>
                                                <option value="Friday">Friday</option>
                                                <option value="Saturday">Saturday</option>
                                                <option value="Sunday">Sunday</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label>Time *</label>
                                            <input
                                                type="time"
                                                name="time"
                                                value={formData.time}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Duration (minutes) *</label>
                                            <input
                                                type="number"
                                                name="duration"
                                                value={formData.duration}
                                                onChange={handleInputChange}
                                                required
                                                min="30"
                                                max="180"
                                                placeholder="e.g., 60"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Capacity *</label>
                                            <input
                                                type="number"
                                                name="capacity"
                                                value={formData.capacity}
                                                onChange={handleInputChange}
                                                required
                                                min="1"
                                                max="50"
                                                placeholder="e.g., 20"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Description</label>
                                        <textarea
                                            name="description"
                                            value={formData.description}
                                            onChange={handleInputChange}
                                            rows="3"
                                            placeholder="Brief description of the class..."
                                        />
                                    </div>

                                    <div className="modal-actions">
                                        <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>
                                            Cancel
                                        </button>
                                        <button type="submit" className="submit-btn">
                                            {editingClass ? 'Update Class' : 'Create Class'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Aulas;
