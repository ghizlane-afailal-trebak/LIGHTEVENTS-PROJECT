import React from "react";
import "../home/ServicesPage.css"; // Importez un fichier CSS commun pour toutes les pages de service

const DecorationPage = () => {
  return (
    <div className="service-page">
      <h1>Decoration Services</h1>
      <p>Transform your venue with our elegant and customizable decorations.</p>

      {/* Section pour les décorations florales */}
      <div className="service-detail">
        <h2>Floral Decorations</h2>
        <p>
          Beautiful floral arrangements to match your event theme. We use fresh, high-quality flowers.
        </p>
        <p><strong>Price:</strong> Starting from €500</p>
        <p><strong>Responsible Vendor:</strong> Fleuriste Elegance</p>
      </div>

      {/* Section pour les décorations modernes */}
      <div className="service-detail">
        <h2>Modern Decorations</h2>
        <p>
          Sleek and contemporary designs to give your event a modern touch.
        </p>
        <p><strong>Price:</strong> Starting from €700</p>
        <p><strong>Responsible Vendor:</strong> Modern Events Co.</p>
      </div>
    </div>
  );
};

export default DecorationPage;