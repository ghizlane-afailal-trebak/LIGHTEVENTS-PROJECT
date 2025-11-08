import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const ServiceCategoryPage = () => {
  const { id } = useParams(); 
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


  useEffect(() => {
    axios.get(`http://localhost:8000/api/categories/${id}/services`)
      .then(response => {
        setServices(response.data);
        setLoading(false);
        
      })
      .catch(error => {
        console.error("Erreur lors du chargement des services :", error);
      });
  }, [id]);

  if (loading) return <p>Chargement des services...</p>;

  return (
    <div style={{ padding: '30px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Offres de cette catégorie</h2>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {services.map(service => (
          <div
            key={service.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '12px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
              padding: '16px',
              width: '300px',
              backgroundColor: 'white'
            }}
          >
            <img
              src={`http://localhost:8000/storage/${service.image}`}
              alt={service.title}
              style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '10px', marginBottom: '10px' }}
            />
            <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>{service.title}</h3>
            <p style={{ color: '#555', marginBottom: '10px' }}>{service.description}</p>

            <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>
              
              Prix : {
                service.pricing_type === 'global' ? `${service.price} DH`
                : service.pricing_type === 'per_person' ? `${service.price_per_person} DH / personne`
                : service.pricing_type === 'per_table' ? `${service.price_per_table} DH / table`
                : 'N/A'
              }
            </p>

            <p style={{ marginBottom: '10px' }}>
              ⭐ {service.average_rating ? service.average_rating.toFixed(1) : "Pas encore noté"}
            </p>

            <div style={{ fontSize: '14px', color: '#333', marginBottom: '10px' }}>
              {service.reviews && service.reviews.length > 0 ? (
                <>
                  <p style={{ fontWeight: 'bold' }}>Avis :</p>
                  <ul style={{ paddingLeft: '16px' }}>
                    {service.reviews.map((review, index) => (
                      <li key={index}>
                        <strong>{review.author} :</strong> {review.comment} ({review.rating}⭐)
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p>Aucun avis disponible.</p>
              )}
            </div>

            <button
              onClick={() => navigate(`/service/reservation/${service.id}`)}

            style={{
                padding: '10px 16px',
                backgroundColor: '#007bff',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
               Réserver
            </button>
          </div>

        ))}
      </div>
    </div>
  );

};

export default ServiceCategoryPage;
