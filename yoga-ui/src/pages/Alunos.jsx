// src/pages/Alunos.jsx - Student Management
import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { MdSearch, MdAdd, MdEdit, MdDelete, MdVisibility, MdClose } from 'react-icons/md';
import './PageTemplate.css';
import './Aulas.css'; // Reuse class management styles

function Students() {
    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState('view'); // 'view', 'edit', 'add'

    useEffect(() => {
        loadStudents();
    }, []);

    useEffect(() => {
        filterStudents();
    }, [searchTerm, students]);

    const loadStudents = () => {
        const savedStudents = localStorage.getItem('students');
        if (savedStudents) {
            const parsedStudents = JSON.parse(savedStudents);
            setStudents(parsedStudents);
            setFilteredStudents(parsedStudents);
        }
    };

    const filterStudents = () => {
        if (!searchTerm) {
            setFilteredStudents(students);
            return;
        }

        const filtered = students.filter(student =>
            student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.phone.includes(searchTerm)
        );
        setFilteredStudents(filtered);
    };

    const handleView = (student) => {
        setSelectedStudent(student);
        setModalMode('view');
        setShowModal(true);
    };

    const handleEdit = (student) => {
        setSelectedStudent({ ...student });
        setModalMode('edit');
        setShowModal(true);
    };

    const handleDelete = (studentId) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            const updatedStudents = students.filter(s => s.id !== studentId);
            setStudents(updatedStudents);
            localStorage.setItem('students', JSON.stringify(updatedStudents));
        }
    };

    const handleSaveEdit = () => {
        const updatedStudents = students.map(s =>
            s.id === selectedStudent.id ? selectedStudent : s
        );
        setStudents(updatedStudents);
        localStorage.setItem('students', JSON.stringify(updatedStudents));
        setShowModal(false);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setSelectedStudent({
                ...selectedStudent,
                [parent]: {
                    ...selectedStudent[parent],
                    [child]: value
                }
            });
        } else {
            setSelectedStudent({
                ...selectedStudent,
                [name]: value
            });
        }
    };

    const getEnrolledClassCount = (studentId) => {
        const student = students.find(s => s.id === studentId);
        return student?.enrolledClasses?.length || 0;
    };

    return (
        <div className="dashboard-container">
            <Sidebar />
            <div className="main-content">
                <Topbar />
                <div className="content-wrapper">
                    <div className="page-header">
                        <div>
                            <h1>Student Management</h1>
                            <p className="page-subtitle">Manage all student profiles and information</p>
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="table-controls">
                        <div className="search-box">
                            <MdSearch className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search by name, email, or phone..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                        </div>
                        <div className="stats-badge">
                            Total Students: {students.length}
                        </div>
                    </div>

                    {/* Students Table */}
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Age</th>
                                    <th>Sex</th>
                                    <th>Phone</th>
                                    <th>Experience</th>
                                    <th>Enrolled Classes</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStudents.length === 0 ? (
                                    <tr>
                                        <td colSpan="9" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-tertiary)' }}>
                                            {searchTerm ? 'No students found matching your search.' : 'No students registered yet.'}
                                        </td>
                                    </tr>
                                ) : (
                                    filteredStudents.map((student) => (
                                        <tr key={student.id}>
                                            <td>
                                                <div style={{ fontWeight: 600 }}>{student.name}</div>
                                            </td>
                                            <td>{student.email}</td>
                                            <td>{student.age}</td>
                                            <td style={{ textTransform: 'capitalize' }}>{student.sex}</td>
                                            <td>{student.phone}</td>
                                            <td style={{ textTransform: 'capitalize' }}>
                                                <span className={`badge badge-${student.preferences?.experienceLevel || 'beginner'}`}>
                                                    {student.preferences?.experienceLevel || 'Beginner'}
                                                </span>
                                            </td>
                                            <td>
                                                <span className="enrolled-count">
                                                    {getEnrolledClassCount(student.id)}
                                                </span>
                                            </td>
                                            <td>
                                                <span className={`status-badge status-${student.status}`}>
                                                    {student.status}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button
                                                        onClick={() => handleView(student)}
                                                        className="action-btn view-btn"
                                                        title="View Details"
                                                    >
                                                        <MdVisibility />
                                                    </button>
                                                    <button
                                                        onClick={() => handleEdit(student)}
                                                        className="action-btn edit-btn"
                                                        title="Edit"
                                                    >
                                                        <MdEdit />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(student.id)}
                                                        className="action-btn delete-btn"
                                                        title="Delete"
                                                    >
                                                        <MdDelete />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Student Details Modal */}
            {showModal && selectedStudent && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{modalMode === 'view' ? 'Student Details' : 'Edit Student'}</h2>
                            <button className="modal-close" onClick={() => setShowModal(false)}>
                                <MdClose />
                            </button>
                        </div>

                        <div className="modal-body">
                            {/* Personal Information */}
                            <div className="form-section">
                                <h3>Personal Information</h3>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Name</label>
                                        {modalMode === 'view' ? (
                                            <p>{selectedStudent.name}</p>
                                        ) : (
                                            <input
                                                type="text"
                                                name="name"
                                                value={selectedStudent.name}
                                                onChange={handleInputChange}
                                                className="form-input"
                                            />
                                        )}
                                    </div>
                                    <div className="form-group">
                                        <label>Email</label>
                                        {modalMode === 'view' ? (
                                            <p>{selectedStudent.email}</p>
                                        ) : (
                                            <input
                                                type="email"
                                                name="email"
                                                value={selectedStudent.email}
                                                onChange={handleInputChange}
                                                className="form-input"
                                            />
                                        )}
                                    </div>
                                    <div className="form-group">
                                        <label>Age</label>
                                        {modalMode === 'view' ? (
                                            <p>{selectedStudent.age}</p>
                                        ) : (
                                            <input
                                                type="number"
                                                name="age"
                                                value={selectedStudent.age}
                                                onChange={handleInputChange}
                                                className="form-input"
                                            />
                                        )}
                                    </div>
                                    <div className="form-group">
                                        <label>Sex</label>
                                        {modalMode === 'view' ? (
                                            <p style={{ textTransform: 'capitalize' }}>{selectedStudent.sex}</p>
                                        ) : (
                                            <select
                                                name="sex"
                                                value={selectedStudent.sex}
                                                onChange={handleInputChange}
                                                className="form-input"
                                            >
                                                <option value="male">Male</option>
                                                <option value="female">Female</option>
                                                <option value="other">Other</option>
                                            </select>
                                        )}
                                    </div>
                                    <div className="form-group">
                                        <label>Phone</label>
                                        {modalMode === 'view' ? (
                                            <p>{selectedStudent.phone}</p>
                                        ) : (
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={selectedStudent.phone}
                                                onChange={handleInputChange}
                                                className="form-input"
                                            />
                                        )}
                                    </div>
                                    <div className="form-group">
                                        <label>Status</label>
                                        {modalMode === 'view' ? (
                                            <p style={{ textTransform: 'capitalize' }}>{selectedStudent.status}</p>
                                        ) : (
                                            <select
                                                name="status"
                                                value={selectedStudent.status}
                                                onChange={handleInputChange}
                                                className="form-input"
                                            >
                                                <option value="active">Active</option>
                                                <option value="inactive">Inactive</option>
                                            </select>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Emergency Contact */}
                            <div className="form-section">
                                <h3>Emergency Contact</h3>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Contact Name</label>
                                        {modalMode === 'view' ? (
                                            <p>{selectedStudent.emergencyContact?.name}</p>
                                        ) : (
                                            <input
                                                type="text"
                                                name="emergencyContact.name"
                                                value={selectedStudent.emergencyContact?.name || ''}
                                                onChange={handleInputChange}
                                                className="form-input"
                                            />
                                        )}
                                    </div>
                                    <div className="form-group">
                                        <label>Contact Phone</label>
                                        {modalMode === 'view' ? (
                                            <p>{selectedStudent.emergencyContact?.phone}</p>
                                        ) : (
                                            <input
                                                type="tel"
                                                name="emergencyContact.phone"
                                                value={selectedStudent.emergencyContact?.phone || ''}
                                                onChange={handleInputChange}
                                                className="form-input"
                                            />
                                        )}
                                    </div>
                                    <div className="form-group">
                                        <label>Relationship</label>
                                        {modalMode === 'view' ? (
                                            <p>{selectedStudent.emergencyContact?.relationship}</p>
                                        ) : (
                                            <input
                                                type="text"
                                                name="emergencyContact.relationship"
                                                value={selectedStudent.emergencyContact?.relationship || ''}
                                                onChange={handleInputChange}
                                                className="form-input"
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Preferences */}
                            <div className="form-section">
                                <h3>Yoga Preferences</h3>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Experience Level</label>
                                        <p style={{ textTransform: 'capitalize' }}>
                                            {selectedStudent.preferences?.experienceLevel || 'Beginner'}
                                        </p>
                                    </div>
                                    <div className="form-group">
                                        <label>Preferred Class Types</label>
                                        <p>{selectedStudent.preferences?.classTypes?.join(', ') || 'None selected'}</p>
                                    </div>
                                </div>
                                {selectedStudent.medicalInfo && (
                                    <div className="form-group">
                                        <label>Medical Information</label>
                                        <p style={{ whiteSpace: 'pre-wrap' }}>{selectedStudent.medicalInfo}</p>
                                    </div>
                                )}
                            </div>

                            {/* Registration Info */}
                            <div className="form-section">
                                <h3>Registration Info</h3>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Registered Date</label>
                                        <p>{new Date(selectedStudent.registeredDate).toLocaleDateString()}</p>
                                    </div>
                                    <div className="form-group">
                                        <label>Student ID</label>
                                        <p style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>{selectedStudent.id}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="modal-footer">
                            {modalMode === 'edit' ? (
                                <>
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className="btn-secondary"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSaveEdit}
                                        className="btn-primary"
                                    >
                                        Save Changes
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="btn-primary"
                                >
                                    Close
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Students;