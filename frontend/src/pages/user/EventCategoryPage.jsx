// EventCategoryPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; 
import axios from 'axios';
import { useParams } from 'react-router-dom';
import EventCategoryHero from './EventCategoryHero';
import eventCategoryConfigs from './eventCategoryConfigs'; 

const EventCategoryPage = () => {
    const { eventCategorySlug } = useParams(); 
    const [readyOffers, setReadyOffers] = useState([]);
    const [media, setMedia] = useState(null);

    useEffect(() => {
        // Check if the category exists in the config
        const categoryConfig = eventCategoryConfigs[eventCategorySlug];

        if (categoryConfig) {
            setMedia(categoryConfig.media); 

            // Fetch ready offers for the category
            axios.get("http://localhost:8000/api/events/category/${eventCategorySlug}")
                .then(response => setReadyOffers(response.data.ready_offers))
                .catch(error => console.error("Error fetching ready offers:", error));
        } else {
           
            console.error('Invalid event category');
        }
    }, [eventCategorySlug]);

    return (
        <div>
            {/* First Section: Event Category Hero */}
            <EventCategoryHero media={media} />

            {/* Second Section: Ready Offers */}
            <section className="ready-offers-section">
                <h2>Ready Offers for {eventCategorySlug}</h2>
                <div className="offers-list">
                    {readyOffers.length > 0 ? (
                        readyOffers.map(offer => (
                            <div key={offer.id} className="offer-item">
                                <h3>{offer.title}</h3>
                                <p>{offer.description}</p>
                                <p><strong>Original Price:</strong> {offer.original_price} MAD</p>
                                <p><strong>Discounted Price:</strong> {offer.discounted_price} MAD</p>

                                        {/* View Offer button */}
                                <Link to={"/offer-details/${offer.id}"}>
                                     <button>View Offer</button>
                                </Link>
                            </div>
                        ))
                    ) : (
                        <p>No offers available for this category.</p>
                    )}
                </div>
            </section>

            {/* Third Section: Customization Button */}
            <section className="customize-section">
                <button>Customize This Event</button>
            </section>
        </div>
    );
};

export default EventCategoryPage;