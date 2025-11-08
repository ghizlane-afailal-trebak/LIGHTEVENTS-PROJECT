import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./WelcomePersonalizeSection.css";
import CustomizedEventForm from "../user/CustomizedEventForm";

const WelcomePersonalizeSection = () => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleOpenModal = () => {
    // Vérifier si l'utilisateur est connecté
    const isAuthenticated = localStorage.getItem('token') !== null;
    
    if (isAuthenticated) {
      // Si connecté, ouvrir directement le modal
      setShowModal(true);
    } else {
      // Si non connecté, rediriger vers login avec état de retour
      navigate('/login', { 
        state: { 
          from: '/personalize-event',
          message: "Please login to personalize your dream event" 
        } 
      });
    }
  };

  const handleCloseModal = () => setShowModal(false);

  return (
    <section className="welcome-personalize">
      <h2>Welcome to LightEvents – Let's Plan Your Dream Event</h2>
      <p>
        You are free to personalize your event with your chosen date and services.
        Whether you're organizing a wedding, corporate retreat, or private celebration,
        we're here to make it memorable – your way.
      </p>

      <button className="personalize-btn" onClick={handleOpenModal}>
        Personalize Your Dream Event
      </button>

      {showModal && (
        <div className="welcome-modal-overlay">
          <div className="welcome-modal-content">
            <button className="welcome-modal-close-btn" onClick={handleCloseModal}>
              ❌
            </button>
            <CustomizedEventForm />
          </div>
        </div>
      )}
    </section>
  );
};

export default WelcomePersonalizeSection;