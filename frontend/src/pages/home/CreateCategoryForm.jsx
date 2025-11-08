import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaUserTie, FaSave, FaSpinner } from 'react-icons/fa';
import './CategoryForm.css';
import Navbar from './NavbarAdmin';

const CreateCategoryForm = () => {
    const [prestataires, setPrestataires] = useState([]);
    const [name, setName] = useState('');
    const [prestataireId, setPrestataireId] = useState('');
    const [message, setMessage] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        const fetchPrestataires = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/prestataires');
                setPrestataires(response.data);
            } catch (error) {
                console.error('Error fetching service providers:', error);
                setMessage({ 
                    text: 'Failed to load service providers', 
                    type: 'error' 
                });
            }
        };
        fetchPrestataires();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.post('http://localhost:8000/api/admin/categories', {
                name,
                prestataire_id: prestataireId
            });

            setMessage({ 
                text: response.data.message || 'Category created successfully!', 
                type: 'success' 
            });
            setName('');
            setPrestataireId('');
        } catch (error) {
            console.error('Error creating category:', error);
            setMessage({ 
                text: error.response?.data?.message || 'Failed to create category', 
                type: 'error' 
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-dashboard">
            {/* Navbar avec gestion de la sidebar */}
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <main className={`main-content ${sidebarOpen ? 'shifted' : ''}`}>
                <div className="dashboard-cont">
                    <h2 className="form-title">
                        <FaUserTie className="title-icon" /> Create New Service Category
                    </h2>

                    {message.text && (
                        <div className={`message ${message.type}`}>
                            {message.text}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="category-form">
                        <div className="form-group">
                            <label htmlFor="name">Category Name *</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                placeholder="Enter category name"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="prestataire_id">Assign Service Provider *</label>
                            <select
                                id="prestataire_id"
                                name="prestataire_id"
                                value={prestataireId}
                                onChange={(e) => setPrestataireId(e.target.value)}
                                required
                            >
                                <option value="">Select a service provider</option>
                                {prestataires.map((prestataire) => (
                                    <option key={prestataire.id} value={prestataire.id}>
                                        {prestataire.name} ({prestataire.email})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button 
                            type="submit" 
                            className="submit-btn"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <FaSpinner className="spinner" /> Processing...
                                </>
                            ) : (
                                <>
                                    <FaSave /> Create Category
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default CreateCategoryForm;
