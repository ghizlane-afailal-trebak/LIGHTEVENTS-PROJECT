import React, { useEffect } from 'react';
import Navbar from '../components/Navbar'; // Import your existing Navbar component
import './AboutUs.css'; // Create this CSS file for styling


const AboutUs = () => {
  useEffect(() => {
    const sections = document.querySelectorAll('.mission-section, .story-section, .values-section');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
      observer.observe(section);
    });
    
    return () => {
      sections.forEach(section => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="about-us-page">
      <Navbar />
       
           {/* Hero Section avec background image */}
           <div className="about-hero-section">
           <video autoPlay loop muted className="video-background">
          <source src="/vedios/Pin_by_Claire_Ostre_on_mapping_Film_texture_Background_creator_Draw.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-overlay"></div>
       
      </div>

      <main className="about-us-content">
        <section className="mission-section">
          <h2>Our Mission</h2>
          <p>
            At LightEvents, we believe every occasion deserves to be extraordinary. 
            We specialize in transforming ordinary gatherings into memorable experiences 
            through innovative design, meticulous planning, and flawless execution.
          </p>
        </section>


        <section className="story-section">
          <h2>Our Story</h2>
          <p>
            Founded in 2023, LightEvents began with a simple idea: to bring light 
            and joy to every event we touch. What started as a small team of passionate 
            event planners has grown into a full-service event management company 
            serving clients across the region.
          </p>
        </section>

        <section className="values-section">
       
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>Creativity</h3>
              <p>We bring fresh, innovative ideas to every event</p>
            </div>
            <div className="value-card">
              <h3>Excellence</h3>
              <p>We strive for perfection in every detail</p>
            </div>
            <div className="value-card">
              <h3>Passion</h3>
              <p>We love what we do and it shows</p>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
};

export default AboutUs;