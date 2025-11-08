import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import ReadyOfferReviews from './ReadyOfferReviews';
import ReadyOfferBookings from './ReadyOfferBookings';
import NavbarAdmin from './NavbarAdmin'; // ✅ Import NavbarAdmin
import './ReadyOfferDetails.css';

const ReadyOfferDetails = () => {
    const { id: readyOfferId } = useParams();
    const [offerDetails, setOfferDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const [sidebarOpen, setSidebarOpen] = useState(false); // ✅ Gérer état sidebar

    useEffect(() => {
        if (!readyOfferId) return;

        axios.get(`http://localhost:8000/api/ready-offers/${readyOfferId}`)
        .then(response => {
                setOfferDetails(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching offer details:", error);
                setError("Failed to load offer details.");
                setLoading(false);
            });
    }, [readyOfferId]);

    if (loading) return <p className="loading">Loading offer details...</p>;
    if (error) return <p className="error">{error}</p>;

    return (
        <div className="ready-offer-details-page">
            {/* ✅ NavbarAdmin comme dans le dashboard */}
            <NavbarAdmin sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <div className="offer-details-container">
                <h2 className="offer-title">Offer Details</h2>

                <div className="offer-header">
                    <img
                        src={offerDetails.image}
                        alt={offerDetails.title}
                        className="offer-image"
                    />
                    <div className="offer-info">
                        <h3>{offerDetails.title}</h3>
                        <p>{offerDetails.description}</p>
                        <p><strong>Original Price:</strong> {offerDetails.original_price} MAD</p>
                        <p><strong>Discounted Price:</strong> <span className="discount">{offerDetails.discounted_price} MAD</span></p>
                    </div>
                </div>

                <div className="offer-services">
                    <h4>Included Services</h4>
                    <ul>
                        {offerDetails.services.map(service => (
                            <li key={service.id}>
                                <h5>{service.title}</h5>
                                <p>{service.description}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                <ReadyOfferBookings readyOfferId={readyOfferId} />
                <ReadyOfferReviews readyOfferId={readyOfferId} />
            </div>
        </div>
    );
};

export default ReadyOfferDetails;
