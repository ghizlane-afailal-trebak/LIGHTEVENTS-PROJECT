import React, { useState, useEffect } from 'react';
import axios from '../auth/axios';
import { useParams } from 'react-router-dom';
import ReadyOfferReviews from "../home/ReadyOfferReviews";
import './ReadyOfferDetailsUser.css';

const ReadyOfferDetails = () => {
    const { id: readyOfferId } = useParams();
    const [offerDetails, setOfferDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!readyOfferId) return;

        axios.get(`http://localhost:8000/api/ready-offers/${readyOfferId}`)
            .then(response => {
                setOfferDetails(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error loading offer details:", error);
                setError("Failed to load offer details.");
                setLoading(false);
            });
    }, [readyOfferId]);

    if (loading) return <div className="ready-offer-details"><p>Loading details...</p></div>;
    if (error) return <div className="ready-offer-details"><p>{error}</p></div>;
    if (!offerDetails) return <div className="ready-offer-details"><p>No offer found</p></div>;

    return (
        <div className="ready-offer-details">
        <div className="main-offer-card">
          {/* Titre et Catégorie */}
          <div className="offer-header">
            <h2>{offerDetails.title}</h2>
            <div className="category-badge">{offerDetails.categorie}</div>
          </div>
          
          {/* Image */}
          <div className="image-card">
            <img src={offerDetails.image} alt={offerDetails.title} className="offer-image" />
          </div>
          
          {/* Prix */}
          <div className="price-cards-container">
            <div className="price-card original-price-card">
              <div className="price-label">Original Price</div>
              <div className="price-value original-price">{offerDetails.original_price} MAD</div>
            </div>
            
            <div className="price-card discounted-price-card">
              <div className="price-label">Discounted Price</div>
              <div className="price-value discounted-price">{offerDetails.discounted_price} MAD</div>
            </div>
          </div>
          
          {/* Description */}
          <div className="description-card">
            <h3 className="description-title">Offer Details</h3>
            <p className="description-content">{offerDetails.description}</p>
          </div>
          
          {/* Bouton */}
          <div className="cta-container">
            <button className="cta-button">Book This Offer</button>
          </div>
        </div>

            <div className="reviews-section">
                <ReadyOfferReviews readyOfferId={readyOfferId} />
            </div>
        </div>
    );
};

export default ReadyOfferDetails;