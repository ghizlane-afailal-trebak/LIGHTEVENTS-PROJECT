import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./ServicesPage.css";

const ServicesPage = () => {
  // Fonctions pour le défilement horizontal
  const scrollLeft = () => {
    const container = document.querySelector('.spg-services-container');
    if (container) {
      container.scrollBy({
        left: -300,
        behavior: 'smooth',
      });
    }
  };

  const scrollRight = () => {
    const container = document.querySelector('.spg-services-container');
    if (container) {
      container.scrollBy({
        left: 300,
        behavior: 'smooth',
      });
    }
  };

  // Gestion de la transparence de la navbar
  const [isNavTransparent, setIsNavTransparent] = useState(true);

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
    <div className="spg-container">
      {/* Texte d'introduction */}
      <div className="spg-intro">
        <h2 className="spg-title">Explore Our Services</h2>
        <p className="spg-subtitle">
          Discover all the services we offer to make your wedding unforgettable.
        </p>
      </div>

      {/* Conteneur des services avec flèches */}
      <div className="spg-services-wrapper">
        <button className="spg-nav-button spg-prev-button" onClick={scrollLeft}>
          &lt;
        </button>
        
        <div className="spg-services-container">
          <div className="spg-services-grid">
            {/* Service 1 : Food */}
            <Link to="/services/category/1" className="spg-service-card">
              <video autoPlay loop muted className="spg-service-video">
                <source src="/vedios/Volcanos Steakhouse(MP4).mp4" type="video/mp4" />
              </video>
              <div className="spg-service-overlay">
                <p className="spg-service-name">Food Services</p>
              </div>
            </Link>

            {/* Service 2 : Location */}
            <Link to="/services/category/2" className="spg-service-card">
              <video autoPlay loop muted className="spg-service-video">
                <source src="/vedios/Springtime_Celebration_event_for_the_University_Hospital_Foundation.mp4" type="video/mp4" />
              </video>
              <div className="spg-service-overlay">
                <p className="spg-service-name">Venue Booking</p>
              </div>
            </Link>

            {/* Service 3 : Decoration */}
            <Link to="/services/category/3" className="spg-service-card">
              <video autoPlay loop muted className="spg-service-video">
                <source src="/vedios/Honey_Thyme_Events_on_Instagram_What_an_opener_MB_Luke_not_only.mp4" type="video/mp4" />
              </video>
              <div className="spg-service-overlay">
                <p className="spg-service-name">Decoration</p>
              </div>
            </Link>

            {/* Service 4 : Music */}
            <Link to="/services/category/4" className="spg-service-card">
              <video autoPlay loop muted className="spg-service-video">
                <source src="/vedios/DjMP4.mp4" type="video/mp4" />
              </video>
              <div className="spg-service-overlay">
                <p className="spg-service-name">Music</p>
              </div>
            </Link>

            {/* Service 5 : Photography */}
            <Link to="/services/category/5" className="spg-service-card">
              <video autoPlay loop muted className="spg-service-video">
                <source src="/vedios/Photography studio _ Studio de photographie(MP4).mp4" type="video/mp4" />
              </video>
              <div className="spg-service-overlay">
                <p className="spg-service-name">Photography</p>
              </div>
            </Link>

            {/* Service 6 : Event Planning */}
            <Link to="/services/category/6" className="spg-service-card">
              <video autoPlay loop muted className="spg-service-video">
                <source src="/vedios/Full_Service_Wedding_Planner_Wedding_Coordination_on_Instagram_POV.mp4" type="video/mp4" />
              </video>
              <div className="spg-service-overlay">
                <p className="spg-service-name">Event Planning</p>
              </div>
            </Link>

          </div>
        </div>

        <button className="spg-nav-button spg-next-button" onClick={scrollRight}>
          &gt;
        </button>
      </div>
    </div>
  );
};

export default ServicesPage;