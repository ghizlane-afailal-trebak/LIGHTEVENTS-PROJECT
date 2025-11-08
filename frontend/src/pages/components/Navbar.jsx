import React, { useState, useEffect } from "react";
import "./Navbar.css"; // Importez un fichier CSS spécifique pour la Navbar
import { Link } from "react-router-dom";

const Navbar = () => {
  const [showAboutDropdown, setShowAboutDropdown] = useState(false);

  const [isNavTransparent, setIsNavTransparent] = useState(true);
  // Gestion du défilement pour changer la transparence de la Navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsNavTransparent(false);
      } else {
        setIsNavTransparent(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <nav className={`navbar ${isNavTransparent ? "transparent" : "solid"}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="logo">LightEvents</div>
        {/* Liens de Navigation */}
        <div className="nav-links">
          <a href="/" className="nav-link">
            Home
          </a>
          {/* Menu déroulant pour Services */}
          <div className="dropdo">
            <a href="#" className="nav-link">
              Services
            </a>
            <div className="dropdo-content">
              {/* Titre et sous-titre centrés */}
              <div className="services-header">
                <h3 className="services-title">Our Services for Unforgettable Events</h3>
                <p className="services-subtitle">Discover our services to make your event unique and memorable.</p>
              </div>
              {/* Liste des services en cercles */}
              <div className="services-circle-list">
                <div className="service-circle">
                  <img
                    src="/images/Premium Vector _ Spoon fork and plate vector icon symbol illustration restaurant logo design.jpg"
                    alt="Service 1"
                    className="service-circle-image"
                  />
                  <span className="service-circle-text">Catering</span>
                </div>
                <div className="service-circle">
                  <img
                    src="/images/Location, address position icon vector in trendy style.jpg"
                    alt="Service 2"
                    className="service-circle-image"
                  />
                  <span className="service-circle-text">Location</span>
                </div>
                <div className="service-circle">
                  <img
                    src="/images/Premium Vector _ Light bulb logo template vector icon illustration.jpg"
                    alt="Service 3"
                    className="service-circle-image"
                  />
                  <span className="service-circle-text">Décoration</span>
                </div>
                <div className="service-circle">
                  <img
                    src="/images/Camera Photography.jpg"
                    alt="Service 4"
                    className="service-circle-image"
                  />
                  <span className="service-circle-text">Photographer</span>
                </div>
              </div>
              {/* Bouton "Voir tous les services" sous forme de cercle */}
              <div className="services-circle-button">
                <a href="/services" className="service-circle-link">
                  <img
                    src="/images/Right arrow outline vector icon on Flicko_io.jpg"
                    alt="Voir tous les services"
                    className="service-circle-image"
                  />
                  <span className="service-circle-hover-text">plus</span>
                </a>
              </div>
            </div>
          </div>
         {/* Menu déroulant pour Events */}
         <div className="dropdown">
            <a href="#" className="nav-link">
              Events
            </a>
            <div className="dropdown-content">
              {/* Formulaire à gauche */}
              <div className="event-form-section">
                {/* Titre et ligne horizontale */}
                <h3 className="event-types-title">Event Types</h3>
                <hr className="event-types-line" />

                {/* Options du formulaire */}
                <div className="event-form">
                  {/* Option Mariage */}
                  <Link to="/wedding" className="event-option">
                    <div className="logo-frame">
                      <img src="/images/Elegant Wedding Floral Glam.jpg" alt="Mariage" />
                    </div>
                    <span>Mariage</span>
                  </Link>

                  {/* Option Anniversaire */}
                  <Link to="/anniversaire" className="event-option">
                    <div className="logo-frame">
                      <img src="/images/Rose Gold Balloon Garland Kit, Nude Pastel Pink Metallic Gold Matte White Balloons Gold and Rose Gold Confetti Balloons for Wedding Bridal Shower Princess Party Girl Birthday Baby Shower Decorations.JPg" alt="Anniversaire" />
                    </div>
                    <span>Anniversaire</span>
                  </Link>

                  {/* Option Événement Académique */}
                  <Link to="/academiqueEvent" className="event-option">
                    <div className="logo-frame">
                      <img src="/images/Location barnum.jpg" alt="Événement Académique" />
                    </div>
                    <span>Academic Event</span>
                  </Link>

                  {/* Option Conférence */}
                  <Link to="/MeetingEvent" className="event-option">
                    <div className="logo-frame">
                      <img src="/images/Engaged Audience Listening.jpg" alt="Conférence" />
                    </div>
                    <span> Meeting </span>
                  </Link>

                  {/* Option Autre */}
                  <Link to="/other" className="event-option">
                    <div className="logo-frame">
                      <img src="/images/C4d.jpg" alt="Autre" />
                    </div>
                    <span>other</span>
                  </Link>
                </div>
              </div>

              {/* Vidéo et texte descriptif à droite */}
              <div className="event-video-section">
                <p className="event-video-text">Explore Pre-Built Events</p>
                <div className="video-button-container">
                  <div className="video-wrapper">
                    <video autoPlay loop muted className="event-video">
                      <source src="/vedios/video_2025-03-20_13-00-19.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                    <Link to="/events" className="event-video-button">
                      View All Events
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
            {/* About Us avec dropdown */}
            <div 
            className="dropdown-container"
            onMouseEnter={() => setShowAboutDropdown(true)}
            onMouseLeave={() => setShowAboutDropdown(false)}
          >
            <button className="nav-link">
              About Us
            </button>
            
            {showAboutDropdown && (
              <div className="about-dropdown">
                <div className="dropdown-description">
                  <p>Discover our story, mission and values</p>
                  <p>that drive LightEvents</p> 
                </div>
                <Link 
                  to="/about" 
                  className="dropdown-button"
                >
                  Learn More
                </Link>
              </div>
            )}
          </div>
          <Link to="/login" className="nav-link">
           Login
          </Link>
          <Link to="/register" className="nav-link">
           Sign Up
          </Link>

        </div>
      </div>
    </nav>
  );
};
export default Navbar;


