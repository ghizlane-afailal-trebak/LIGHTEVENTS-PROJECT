import React, { useState, useEffect } from 'react';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServicesPage from "./ServicesPage"; // Importez la page des services
import "./WeddingPage.css"; // Importez un fichier CSS spécifique pour cette page
import { useNavigate } from "react-router-dom"; // Importez useNavigate
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import axios from '../auth/axios';
import CustomerReviews from "../user/CustomerReviewsEvents";
import WelcomePersonalizeSection from "./WelcomePersonalizeSection";

const AcademicEventPage = () => {
  const navigate = useNavigate(); // Initialisez le hook useNavigate
  const [readyOffers, setReadyOffers] = useState([]);
  useEffect(() => {
        // Fetch ready offers for the category
        axios.get('http://localhost:8000/api/events/category/academic')
            .then(response => setReadyOffers(response.data.ready_offers))
            .catch(error => console.error("Error fetching ready offers:", error));
});

  return (
    <div className="wedding-page">
      {/* Barre de Navigation */}
      <Navbar />    

      {/* Section Hero */}
      <section className="hero">
        <video autoPlay loop muted className="video-background">
          <source src="/vedios/1022387552907710593(MP4).mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="overlay">
          <h1>Your event, Organized with details</h1>
          <p>Discover our services for an unforgettable day</p>
          <button 
  className="start-planning-button"
  onClick={() => document.getElementById("customize-event")?.scrollIntoView({ behavior: "smooth" })}
>
  Start Planning Now
</button>
        </div>
      </section>
  <div>
          
            {/* Second Section: Ready Offers */}
            <section className="ready-offers-section">
                <h2>Ready Offers for Academic Event </h2>
                <div className="offers-list">
                    {readyOffers.length > 0 ? (
                        readyOffers.map(offer => (
                            <div key={offer.id} className="offer-item">
                                <h3>{offer.title}</h3>
                                <p>{offer.description}</p>
                                <p><strong>Original Price:</strong> {offer.original_price} MAD</p>
                                <p><strong>Discounted Price:</strong> {offer.discounted_price} MAD</p>
                                        {/* View Offer button */}
                                <Link to={`/offer-details/${offer.id}`}>
                                     <button>View Offer</button>
                                </Link>
                            </div>
                        ))
                    ) : (
                        <p>No offers available for this category.</p>
                    )}
                </div>
            </section>
        </div>

      {/* Section des Services */}
      <ServicesPage /> {/* Incluez la page des services ici */}

      {/* Section Why Choose Us */}

      <section className="why-choose-us" id="customize-event">
  <WelcomePersonalizeSection onPersonalize={() => {}} />
</section>

      <CustomerReviews /> {/* Utilisez le composant CustomerReviews ici */}
      {/* Footer */}
        <Footer />
    </div>
  );
};

export default AcademicEventPage;