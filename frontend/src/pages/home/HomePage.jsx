import React, { useState, useEffect } from "react";
import "./HomePage.css"; 
import CustomerReviews from "../components/CustomerReviews";
import Navbar from "../components/Navbar"; 
import Services from "./ServicesPage";
const HomePage = () => {
  
  return (
    <div className="home-page">
   
      <Navbar />
      
      <div className="video-section">
      
        <video autoPlay loop muted className="video-background">
          <source src="/vedios/Pin_by_Haritini_designs_on_VRANAS_RESORT_Video_Wedding_photography.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="video-overlay"></div>

     
        <div className="video-content">
          <h1 className="video-title">Welcome to LightEvents</h1>
          <p className="video-subtitle">
            WE DESIGN<br />
            THE PLACES WHERE<br />
            PEOPLE LOVE TO BE TOGETHER.
          </p>
        </div>
      </div>
   
 <Services />
     

      <div className="recent-events-section">
   
        <div className="recent-events-intro">
          <h2 className="recent-events-title">High touch and high tech with our platform</h2>
          <p className="recent-events-subtitle">
            Explore the latest events managed by LightEvents. From corporate gatherings to private celebrations, we bring your vision to life.
          </p>
        </div>

     
        <div className="recent-events-list">
    
          <div className="event-item">
            <div className="event-image-container">
              <img
                src="/images/6f167d83-5b9f-4fa5-a484-200036c6a60c.jpg"
                alt="Corporate Conference"
                className="event-image"
              />
            </div>
            <div className="event-text">
              <h3 className="event-name">Corporate Conference</h3>
              <p className="event-description">
                A successful conference for 500+ attendees, featuring keynote speakers and networking sessions. Our team ensured seamless logistics and cutting-edge technology to make this event a grand success.
              </p>
              <p className="event-date">Date: October 15, 2023</p>
              <p className="event-location">Location: Paris, France</p>
            </div>
          </div>

      
          <div className="event-item reverse">
            <div className="event-image-container">
              <img
                src="/images/dc435f57-de8d-4403-9c51-8daddca00681.jpg"
                alt="Wedding Celebration"
                className="event-image"
              />
            </div>
            <div className="event-text">
              <h3 className="event-name">Wedding Celebration</h3>
              <p className="event-description">
                A magical wedding celebration with stunning decor, gourmet food, and live music. We created a dreamlike atmosphere that left everyone in awe.
              </p>
              <p className="event-date">Date: November 5, 2023</p>
              <p className="event-location">Location: Marrakech, Morocco</p>
            </div>
          </div>

         
          <div className="event-item">
            <div className="event-image-container">
              <img
                src="/images/La Jolla Wedding from Alchemy Fine Events + Samuel Lippke Photography.jpg"
                alt="Product Launch"
                className="event-image"
              />
            </div>
            <div className="event-text">
              <h3 className="event-name">Product Launch</h3>
              <p className="event-description">
                An innovative product launch event with interactive demos and media coverage. Our team handled everything from setup to live streaming, ensuring a flawless experience.
              </p>
              <p className="event-date">Date: December 10, 2023</p>
              <p className="event-location">Location: New York, USA</p>
            </div>
          </div>

       
          <div className="event-item reverse">
            <div className="event-image-container">
              <img
                src="/images/dream wedding venue.jpg"
                alt="Charity Gala"
                className="event-image"
              />
            </div>
            <div className="event-text">
              <h3 className="event-name">Charity Gala</h3>
              <p className="event-description">
                A glamorous charity gala to raise funds for a noble cause. The event featured live performances, auctions, and a gourmet dinner.
              </p>
              <p className="event-date">Date: January 20, 2024</p>
              <p className="event-location">Location: London, UK</p>
            </div>
          </div>

          <div className="event-item">
            <div className="event-image-container">
              <img
                src="/images/ace5c6d2-9381-49b5-ba69-cdd6a8fccfdb.jpg"
                alt="Tech Summit"
                className="event-image"
              />
            </div>
            <div className="event-text">
              <h3 className="event-name">Tech Summit</h3>
              <p className="event-description">
                A global tech summit bringing together industry leaders to discuss the future of technology. The event included panel discussions, workshops, and networking opportunities.
              </p>
              <p className="event-date">Date: February 15, 2024</p>
              <p className="event-location">Location: San Francisco, USA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Section Avis Clients */}
      <CustomerReviews /> 
       
    </div>
  );
};

export default HomePage;