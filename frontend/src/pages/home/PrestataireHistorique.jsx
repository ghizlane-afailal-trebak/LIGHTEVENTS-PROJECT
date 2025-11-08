import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { FaHistory, FaUser, FaCalendarAlt, FaStar, FaComment, FaSpinner } from "react-icons/fa";
import './ProviderHistory.css';

const ProviderHistory = () => {
  const { id } = useParams();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/providers/${id}/history`);
        setServices(response.data);
      } catch (err) {
        console.error("Error fetching provider history:", err);
        setError("Failed to load service history");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [id]);

  if (loading) {
    return (
      <div className="loading-container">
        <FaSpinner className="spinner" /> Loading service history...
      </div>
    );
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="provider-history-container">
      <div className="history-header">
        <h2><FaHistory /> Service History</h2>
        <p>Detailed record of all services provided</p>
      </div>

      {services.length === 0 ? (
        <div className="no-results">No services found</div>
      ) : (
        <div className="services-list">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-header">
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>

              <div className="bookings-section">
                <h4><FaCalendarAlt /> Bookings</h4>
                {service.reservations.length > 0 ? (
                  <div className="bookings-list">
                    {service.reservations.map(booking => (
                      <div key={booking.id} className="booking-item">
                        <p><FaUser /> Client: {booking.user?.name || "Unknown"}</p>
                        <p>Date: {new Date(booking.reservation_date).toLocaleDateString()}</p>
                        <p className={`status ${booking.status}`}>
                          Status: {booking.status}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-data">No bookings</p>
                )}
              </div>

              <div className="reviews-section">
                <h4><FaStar /> Reviews</h4>
                {service.reviews.length > 0 ? (
                  <div className="reviews-list">
                    {service.reviews.map(review => (
                      <div key={review.id} className="review-item">
                        <div className="review-header">
                          <p><FaUser /> {review.user?.name || "Anonymous"}</p>
                          <div className="rating">
                            {[...Array(5)].map((_, i) => (
                              <FaStar 
                                key={i} 
                                className={i < review.rating ? "filled" : "empty"} 
                              />
                            ))}
                          </div>
                        </div>
                        {review.comment && (
                          <p className="comment"><FaComment /> {review.comment}</p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-data">No reviews</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProviderHistory;