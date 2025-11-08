import React, { useState, useEffect, useRef } from "react";
import "./CustomerReviews.css"; // Importe les styles spécifiques à ce composant
import CustomizeEventSection from "./CustomizeEventSection"; // Importez le nouveau composant

const CustomerReviews = () => {
  // Tableau d'avis
  const reviews = [
    {
      rating: "★★★★★",
      text: "“Very helpful end-to-end event planning assistance! Quick turnaround and wonderful customer service.”",
      author: "Rachel Nakauchi",
      role: "Executive Assistant",
      company: "Instacart",
    },
    {
      rating: "★★★★★",
      text: "“Working with BoomPop allowed me to feel excited about this offsite and happily take on planning the next.”",
      author: "Nicole B.",
      role: "VP of People",
      company: "",
    },
    {
      rating: "★★★★★",
      text: "“It was a matter of evaluating where we put our resources, and it made a lot of sense to have folks who do this on the regular help us plan something really fun and memorable.”",
      author: "Kelly S-F.",
      role: "Chief of Staff",
      company: "Gremlin",
    },
    {
      rating: "★★★★★",
      text: "“The team at LightEvents made our corporate retreat unforgettable. Everything was perfectly organized!”",
      author: "John Doe",
      role: "Marketing Manager",
      company: "TechCorp",
    },
    {
      rating: "★★★★★",
      text: "“Excellent service and attention to detail. Our event was a huge success thanks to LightEvents.”",
      author: "Jane Smith",
      role: "Event Coordinator",
      company: "Creative Solutions",
    },
  ];

  // État pour gérer l'index des avis affichés
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fonction pour afficher les avis suivants
  const showNextReviews = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 2) % reviews.length);
  };

  // Fonction pour afficher les avis précédents
  const showPreviousReviews = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 2 + reviews.length) % reviews.length);
  };

  // Effet pour le défilement automatique
  useEffect(() => {
    const interval = setInterval(() => {
      showNextReviews();
    }, 5000); // Défile toutes les 5 secondes

    return () => clearInterval(interval); // Nettoyer l'intervalle
  }, []);

  return (
    <div className="customer-reviews-section">
      {/* Titre et description */}
    
      <div className="reviews-intro">
        <h2 className="reviews-title">What customers say about LightEvents</h2>
        <p className="reviews-subtitle">
          Find out why customers love LightEvents.
        </p>
      </div>

      {/* Conteneur des avis */}
      <div className="reviews-container">
        {/* Bouton précédent */}
        <button className="scroll-button left" onClick={showPreviousReviews}>
          &larr;
        </button>

        {/* Afficher 2 avis à la fois */}
        {reviews.slice(currentIndex, currentIndex + 2).map((review, index) => (
          <div key={index} className="review-card">
            <div className="review-rating">{review.rating}</div>
            <p className="review-text">{review.text}</p>
            <div className="review-author">
              <span className="author-name">{review.author}</span>
              <span className="author-role">{review.role}</span>
              {review.company && (
                <span className="author-company">{review.company}</span>
              )}
            </div>
          </div>
        ))}

        {/* Bouton suivant */}
        <button className="scroll-button right" onClick={showNextReviews}>
          &rarr;
        </button>
      </div>
      
      {/* Section "Delivering extraordinary results" */}
      <ResultsSection />

         {/* Section de personnalisation de l'événement */}
    <CustomizeEventSection />
   

    </div>
  );
};

// Composant pour la section des résultats
const ResultsSection = () => {
  const sectionRef = useRef(null); // Référence à la section
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true); // Démarrer l'animation lorsque la section est visible
        } else {
          setAnimate(false); // Arrêter l'animation lorsque la section n'est pas visible
        }
      },
      { threshold: 0.5 } // Déclencher lorsque 50% de la section est visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div className="results-section" ref={sectionRef}>
      <h2 className="results-title">Delivering extraordinary results</h2>
      <div className="results-grid">
        {/* Bloc 1 : 5 Stars */}
        <div className="result-card">
          <img
            src="/images/Free Photo _ Five golden stars for client excellent evaluation after use product and service concept by 3d render.jpg" // Chemin de l'image
            alt="5 Stars"
            className="result-image"
          />
          <div className="result-content">
            <div className="result-rating">5 Stars</div>
          </div>
        </div>

        {/* Bloc 2 : 400,000+ Attendees */}
        <div className="result-card">
          <img
            src="/images/Beige Mockup Aesthetic Site web Publication Instagram.png" // Chemin de l'image
            alt="400,000+ Attendees"
            className="result-image"
          />
          <div className="result-content">
            <div className="result-number">
              <AnimatedCounter target="400000" duration={2000} animate={animate} />
            </div>
            <div className="result-subtext">Attendees hosted</div>
          </div>
        </div>

        {/* Bloc 3 : 500K+ Vendor Partners */}
        <div className="result-card">
          <img
            src="/images/Free Business Handshake Sealed Image _ Download at StockCake.jpg" // Chemin de l'image
            alt="500K+ Vendor Partners"
            className="result-image"
          />
          <div className="result-content">
            <div className="result-number">
              <AnimatedCounter target="500000" duration={2000} animate={animate} />
            </div>
            <div className="result-subtext">Vendor partners</div>
          </div>
        </div>
      </div>
     
    </div>
    
  );
};

// Composant pour le compteur animé
const AnimatedCounter = ({ target, duration, animate }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (animate) {
      let start = 0;
      const end = parseInt(target.replace(/,/g, "")); // Supprimer les virgules et convertir en nombre
      const increment = Math.ceil(end / (duration / 16)); // Incrément pour une animation fluide

      const timer = setInterval(() => {
        start += increment; // Incrémenter
        if (start >= end) {
          start = end; // S'assurer que le compteur ne dépasse pas la cible
          clearInterval(timer); // Arrêter le compteur une fois la cible atteinte
        }
        setCount(start);
      }, 16); // Mettre à jour toutes les 16ms (60 FPS)

      return () => clearInterval(timer); // Nettoyer l'intervalle
    }
  }, [target, duration, animate]);

  return <span>{count.toLocaleString()}+</span>; // Afficher le nombre avec des virgules
};

export default CustomerReviews;