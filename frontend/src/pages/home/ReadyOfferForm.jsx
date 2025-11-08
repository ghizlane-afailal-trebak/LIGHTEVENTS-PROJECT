import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import Navbar from './NavbarAdmin';
import './ReadyOfferForm.css';

const ReadyOfferForm = () => {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        image: null,
        services: [],
        originalPrice: '',
        discountedPrice: '',
        category: '',
    });
    const [allServices, setAllServices] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:8000/api/admin/ready-offers/services')
            .then(response => {
                setAllServices(response.data);
            })
            .catch(error => console.error("Error fetching services:", error));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        setFormData(prev => ({
            ...prev,
            image: e.target.files[0]
        }));
    };

    const handleServiceChange = (e) => {
        const { value, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            services: checked
                ? [...prev.services, value]
                : prev.services.filter(service => service !== value)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("title", formData.title);
        data.append("description", formData.description);
        data.append("image", formData.image);
        data.append("original_price", parseFloat(formData.originalPrice));
        data.append("discounted_price", parseFloat(formData.discountedPrice));
        data.append("categorie", formData.category);

        formData.services.forEach(service => data.append("services[]", service));

        try {
            await axios.post(
                "http://localhost:8000/api/admin/ready-offers",
                data,
                { headers: { "Content-Type": "multipart/form-data" } }
            );
            navigate("/admin/readyOffers");
        } catch (error) {
            console.error("Error creating offer:", error.response?.data);
            alert("Error creating offer. Please check the form data.");
        }
    };

    return (
        <div className="admin-dashboard">
            <header className="dashboard-header">
                <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
                    {sidebarOpen ? '×' : '☰'}
                </button>
                <h1>Create Ready Offer <span className="project-name">LightEvents</span></h1>
            </header>

            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            
            <main className={`main-content ${sidebarOpen ? 'shifted' : ''}`}>
                <div className="dashboard-containerrr">
                    <form className="offer-form" onSubmit={handleSubmit}>
                        <h2 className="form-title">Create New Ready Offer</h2>
                        
                        <div className="form-group">
                            <label>Offer Title *</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Description *</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                rows="5"
                            />
                        </div>

                        <div className="form-group">
                            <label>Image *</label>
                            <input
                                type="file"
                                onChange={handleFileChange}
                                accept="image/*"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Category *</label>
                            <select 
                                name="category" 
                                value={formData.category} 
                                onChange={handleChange} 
                                required
                            >
                                <option value="">Select a category</option>
                                <option value="wedding">Wedding</option>
                                <option value="birthday">Birthday</option>
                                <option value="academic">Academic Event</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Original Price (MAD) *</label>
                            <input
                                type="number"
                                name="originalPrice"
                                value={formData.originalPrice}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Discounted Price (MAD) *</label>
                            <input
                                type="number"
                                name="discountedPrice"
                                value={formData.discountedPrice}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Included Services</label>
                            <div className="services-checkbox-group">
                                {allServices.map(service => (
                                    <label key={service.id} className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            value={service.id}
                                            checked={formData.services.includes(service.id.toString())}
                                            onChange={handleServiceChange}
                                        />
                                        <span>{service.title}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="form-actions">
                            <button 
                                type="button" 
                                className="btn-cancel"
                                onClick={() => navigate("/admin/readyOffers")}
                            >
                                Cancel
                            </button>
                            <button type="submit" className="btn-submit">
                                Create Offer
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default ReadyOfferForm;