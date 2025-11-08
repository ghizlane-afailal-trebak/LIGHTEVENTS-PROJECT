import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { FaCalendarAlt, FaUser, FaEnvelope, FaPhone, FaInfoCircle, FaSpinner } from 'react-icons/fa';
import './ReadyOfferBookings.css';

const ReadyOfferBookings = () => {
    const { id } = useParams();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await axios.get(`http://localhost:8000/api/admin/ready-offers/${id}/bookings`);
                setBookings(response.data);
            } catch (err) {
                console.error("Error fetching bookings:", err);
                setError("Failed to load bookings data");
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [id]);

    if (loading) {
        return (
            <div className="loading-container">
                <FaSpinner className="spinner" /> Loading bookings...
            </div>
        );
    }

    if (error) {
        return <div className="error-message">{error}</div>;
    }

    return (
        <div className="bookings-container">
            <h2 className="bookings-header">
                <FaCalendarAlt /> Bookings for Offer #{id}
                {bookings.length > 0 && (
                    <span className="bookings-count">{bookings.length} booking{bookings.length !== 1 ? 's' : ''}</span>
                )}
            </h2>

            {bookings.length === 0 ? (
                <div className="no-bookings">
                    No bookings found for this offer
                </div>
            ) : (
                <div className="bookings-list">
                    {bookings.map(booking => (
                        <div key={booking.id} className="booking-card">
                            <div className="booking-header">
                                <h3>
                                    <FaUser /> {booking.user?.name || 'Unknown Customer'}
                                </h3>
                                <span className={`status-badge ${booking.status.toLowerCase()}`}>
                                    {booking.status}
                                </span>
                            </div>
                            
                            <div className="booking-details">
                                <div className="detail-row">
                                    <FaEnvelope className="detail-icon" />
                                    <span>{booking.user?.email || 'Email not available'}</span>
                                </div>
                                
                                <div className="detail-row">
                                    <FaPhone className="detail-icon" />
                                    <span>{booking.user?.phone_number || 'Phone not available'}</span>
                                </div>
                                
                                <div className="detail-row">
                                    <FaCalendarAlt className="detail-icon" />
                                    <span>
                                        {booking.reservation_date 
                                            ? new Date(booking.reservation_date).toLocaleDateString() 
                                            : 'Date not specified'}
                                    </span>
                                </div>
                            </div>
                            
                            {booking.notes && (
                                <div className="booking-notes">
                                    <FaInfoCircle className="notes-icon" />
                                    <p>{booking.notes}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ReadyOfferBookings;