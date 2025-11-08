import React from "react";
import "./Footer.css"; // Importez les styles spécifiques au footer

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
      <h2>Would you like more information?</h2>

{/* Container for horizontally aligned sections */}
<div className="footer-sections-container">
  <div className="footer-section">
    <h3>Let's discuss your project</h3>
    <p>Come and meet us at our offices in Vendergues*</p>
  </div>

  <div className="footer-section">
    <h3>Let's create a personalized offer</h3>
    <p>Techniques tailored to the needs of Refinement*</p>
  </div>

  <div className="footer-section">
    <h3>Highlight your event</h3>
    <p>10 years of expertise at the service of our clients</p>
  </div>

  <div className="footer-section">
    <h3>Contact us</h3>
    <p>Light Événement holds the label for live performance service providers No. 168</p>
  </div>
</div>

        {/* Colonnes et autres éléments */}
        <div className="footer-columns-container">
          {/* Colonne 1 : OFFERINGS */}
          <div className="footer-column">
            <h3>OFFERINGS</h3>
            <ul>
              <li>Offsites & Retreats</li>
              <li>Client Events</li>
              <li>SKOs</li>
              <li>Conferences</li>
              <li>Incentive Trips</li>
              <li>Expedited Planning</li>
              <li>Full Service Planning</li>
            </ul>
          </div>

          {/* Colonne 2 : PLATFORM */}
          <div className="footer-column">
            <h3>PLATFORM</h3>
            <ul>
              <li>Event Management</li>
              <li>Guest Management</li>
              <li>AI Text Messenger</li>
              <li>Event Ticketing</li>
              <li>Vendor Sourcing</li>
              <li>Product Updates</li>
            </ul>
          </div>

          {/* Colonne 3 : WHY BOOMPOP */}
          <div className="footer-column">
            <h3>WHY LIGHTEVENTS</h3>
            <ul>
              <li>Customer Stories</li>
              <li>Data Security</li>
              <li>Schedule a Demo</li>
            </ul>
          </div>

          {/* Colonne 4 : RESOURCES */}
          <div className="footer-column">
            <h3>RESOURCES</h3>
            <ul>
              <li>Budget Estimator</li>
              <li>Pre-Build Events</li>
              <li>City Guides</li>
              <li>Blog</li>
              <li>Escoles</li>
              <li>Event Content Ideas</li>
            </ul>
          </div>

          {/* Colonne 5 : COMPANY */}
          <div className="footer-column">
            <h3>COMPANY</h3>
            <ul>
              <li>Events Team</li>
              <li>About Us</li>
              <li>Our Offsites</li>
              <li>News</li>
              <li>Careers</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Colonne 6 : STAY UP TO DATE */}
          <div className="footer-column">
            <h3>STAY UP TO DATE</h3>
            <div className="newsletter">
              <input type="email" placeholder="Your email address" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
      </div>

      {/* Section du bas */}
      <div className="footer-bottom">
        <p>© 2025 LightEVENTS, Inc.</p>
        <ul className="footer-links">
          <li>Terms of Use</li>
          <li>Privacy</li>
          <li>Copyright Policy</li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;