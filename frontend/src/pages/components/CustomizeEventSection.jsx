import React from "react";
import "./CustomizeEventSection.css"; // Importez les styles spécifiques à cette section

const CustomizeEventSection = () => {
  return (
    <div className="customize-event-section">
      {/* Vidéo en arrière-plan */}
      <video autoPlay loop muted className="background-video">
        <source src="/vedios/2025-03-18 à 14.53.15_cc829b1d.mp4" type="video/mp4" />
        Votre navigateur ne supporte pas la vidéo.
      </video>

      {/* Contenu de la section */}
      <div className="customize-event-content">
        <h2 className="customize-event-title">
          One platform for all your <strong>event needs</strong>
        </h2>
        <p className="customize-event-description">
          Our all-in-one software manages everything from sourcing to guest communication to financials and more.
        </p>
        <button className="get-started-button">Choose your event</button>
      </div>
    </div>
  );
};

export default CustomizeEventSection;