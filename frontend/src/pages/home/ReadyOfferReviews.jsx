import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaStar, FaUser, FaComment, FaSpinner, FaRegStar } from 'react-icons/fa';
import './ReadyOfferReviews.css';

const ReadyOfferReviews = ({ readyOfferId }) => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchReviews = async () => {
            if (!readyOfferId) return;
            
            try {
                const response = await axios.get(`http://localhost:8000/api/admin/ready-offers/${readyOfferId}/reviews`);
                setReviews(response.data);
            } catch (err) {
                console.error("Error loading reviews:", err);
                setError("Failed to load reviews");
            } finally {
                setLoading(false);
            }
        };

        fetchReviews();
    }, [readyOfferId]);

    if (loading) {
        return (
            <div className="reviews-loading">
                <FaSpinner className="spinner" /> Loading reviews...
            </div>
        );
    }

    if (error) {
        return <div className="reviews-error">{error}</div>;
    }

    return (
        <div className="ready-offer-reviews">
            <h2 className="reviews-header">
                <FaComment /> Customer Reviews
                {reviews.length > 0 && (
                    <span className="reviews-count">{reviews.length} review{reviews.length !== 1 ? 's' : ''}</span>
                )}
            </h2>

            {reviews.length === 0 ? (
                <div className="no-reviews">
                    No reviews yet for this offer
                </div>
            ) : (
                <div className="reviews-list">
                    {reviews.map(review => (
                        <div key={review.id} className="review-card">
                            <div className="review-header">
                                <div className="reviewer-info">
                                    <FaUser className="user-icon" />
                                    <span className="reviewer-name">
                                        {review.user?.name || 'Anonymous'}
                                    </span>
                                </div>
                                <div className="review-rating">
                                    {[...Array(5)].map((_, i) => (
                                        i < review.rating ? (
                                            <FaStar key={i} className="star filled" />
                                        ) : (
                                            <FaRegStar key={i} className="star empty" />
                                        )
                                    ))}
                                    <span className="rating-text">{review.rating}/5</span>
                                </div>
                            </div>
                            {review.comment && (
                                <div className="review-comment">
                                    <FaComment className="comment-icon" />
                                    <p>{review.comment}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ReadyOfferReviews;