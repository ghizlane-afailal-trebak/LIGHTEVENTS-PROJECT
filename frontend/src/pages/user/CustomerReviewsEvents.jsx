import React, { useState, useEffect } from "react";
import "../components/CustomerReviews.css"; // Styles spécifiques

const CustomerReviews = () => {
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

  const [currentIndex, setCurrentIndex] = useState(0);

  const showNextReviews = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 2) % reviews.length);
  };

  const showPreviousReviews = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 2 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      showNextReviews();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="customer-reviews-section">
      <div className="reviews-intro">
        <h2 className="reviews-title">What customers say about LightEvents</h2>
        <p className="reviews-subtitle">
          Find out why customers love LightEvents.
        </p>
      </div>

      <div className="reviews-container">
        <button className="scroll-button left" onClick={showPreviousReviews}>
          &larr;
        </button>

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

        <button className="scroll-button right" onClick={showNextReviews}>
          &rarr;
        </button>
      </div>
    </div>
  );
};

export default CustomerReviews;
