import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import Navbar from './NavbarAdmin';
import './ReadyOfferList.css';

const ReadyOfferList = () => {
    const [offers, setOffers] = useState([]);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:8000/api/admin/ready-offers').then(response => {
            setOffers(response.data);
        });
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this offer?")) {
            try {
                await axios.delete(`http://localhost:8000/api/admin/ready-offers/${id}`);
                setOffers(offers.filter(offer => offer.id !== id));
            } catch (error) {
                console.error("Error deleting offer:", error);
            }
        }
    };

    return (
        <div className="admin-dashboard">
            <header className="dashboard-header">
                <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
                    {sidebarOpen ? '×' : '☰'}
                </button>
                <h1>Ready Offers <span className="project-name">LightEvents</span></h1>
            </header>

            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <main className={`main-content ${sidebarOpen ? 'shifted' : ''}`}>
                <div className="dashboard-containerr">
                    {offers.length === 0 ? (
                        <p className="no-offers">No ready offers available.</p>
                    ) : (
                        <div className="offer-list">
                            {offers.map(offer => (
                                <div key={offer.id} className="offer-card">
                                    <h3>{offer.title}</h3>
                                    <p>{offer.description}</p>
                                    {offer.image_url && (
                                        <img src={offer.image_url} alt="Offer preview" className="offer-img" />
                                    )}
                                    <ul className="service-list">
                                        {offer.services.map(service => (
                                            <li key={service.id}>{service.title}</li>
                                        ))}
                                    </ul>
                                    <p><strong>Original Price:</strong> {offer.original_price} MAD</p>
                                    <p><strong>Discounted Price:</strong> {offer.discounted_price} MAD</p>

                                    <div className="action-buttons">
                                        <button className="delete-btn" onClick={() => handleDelete(offer.id)}>🗑 Delete</button>
                                        <button className="edit-btn" onClick={() => navigate(`/admin/ready-offers/edit/${offer.id}`)}>✏ Edit</button>
                                        <button className="view-btn" onClick={() => navigate(`/admin/ready-offers/${offer.id}/details`)}>🔍 View Details</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default ReadyOfferList;
