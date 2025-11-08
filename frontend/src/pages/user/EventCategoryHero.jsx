// EventCategoryHero.jsx
import React from 'react';

const EventCategoryHero = ({ media }) => {
    if (!media) return <p>Loading media...</p>; // Show loading until media is available

    return (
        <section className="event-category-hero">
            {media.type === 'video' ? (
                <video controls>
                    <source src={media.url} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            ) : (
                <img src={media.url} alt="Category Media" />
            )}
        </section>
    );
};

export default EventCategoryHero;