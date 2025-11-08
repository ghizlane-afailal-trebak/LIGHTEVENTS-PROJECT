import React from "react";
import "../home/ServicesPage.css"; // Importez un fichier CSS commun pour toutes les pages de service

const CateringPage = () => {
  return (
    <div className="service-page">
      <h1>Catering Services</h1>
      <p>Discover our delicious catering options for your event.</p>

      {/* Section pour la nourriture marocaine */}
      <div className="service-detail">
        <h2>Moroccan Food</h2>
        <p>
          Enjoy authentic Moroccan dishes prepared by our expert chefs. From tagines to couscous,
          we bring the flavors of Morocco to your event.
        </p>
        <p><strong>Price:</strong> €50 per person</p>
        <p><strong>Responsible Vendor:</strong> Chef Ahmed</p>
      </div>

      {/* Section pour le buffet salé et sucré */}
      <div className="service-detail">
        <h2>Sweet and Savory Buffet</h2>
        <p>
          A perfect mix of sweet and savory options to satisfy all your guests. Includes pastries,
          sandwiches, salads, and desserts.
        </p>
        <p><strong>Price:</strong> €40 per person</p>
        <p><strong>Responsible Vendor:</strong> Le Gourmet Catering</p>
      </div>

      {/* Section pour les jus */}
      <div className="service-detail">
        <h2>Fresh Juices</h2>
        <p>
          Refresh your guests with a variety of fresh juices made from seasonal fruits.
        </p>
        <p><strong>Price:</strong> €10 per person</p>
        <p><strong>Responsible Vendor:</strong> Juice Bar Delight</p>
      </div>
    </div>
  );
};

export default CateringPage;