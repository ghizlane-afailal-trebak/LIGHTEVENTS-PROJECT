import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ReservationPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [reservationDate, setReservationDate] = useState('');
  const [capacity, setCapacity] = useState(1); // nombre de personnes ou de tables
  const [finalPrice, setFinalPrice] = useState(0);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/services/${serviceId}`)
      .then(response => {
        setService(response.data);
      })
      .catch(() => {
        alert("Erreur : service introuvable.");
        navigate('/');
      });
  }, [serviceId, navigate]);

  useEffect(() => {
    if (!service) return;

    let price = 0;
    switch (service.pricing_type) {
      case 'global':
        price = service.price;
        break;
      case 'per_person':
        price = service.price_per_person * capacity;
        break;
      case 'per_table':
        price = service.price_per_table * capacity;
        break;
      default:
        price = 0;
    }
    setFinalPrice(price);
  }, [service, capacity]);

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post('http://localhost:8000/api/reservations', {
        name,
        email,
        phone,
        reservation_date: reservationDate, // ✅ correspond au nom attendu
        service_id: service.id,
        price: finalPrice, // ✅ correspond au nom attendu
        capacity // facultatif selon le type de service
      })
      
      .then(response => {
        console.log("Réponse:", response.data);
      })
      .catch(error => {
        console.error("Erreur:", error.response?.data || error.message);
      });
      
  };

  if (!service) return <p>Chargement du service...</p>;

  return (
    <div style={{ padding: '30px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Réserver : {service.title}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input type="text" placeholder="Nom" value={name} onChange={e => setName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="tel" placeholder="Téléphone" value={phone} onChange={e => setPhone(e.target.value)} required />
        <input type="date" value={reservationDate} onChange={e => setReservationDate(e.target.value)} required />

        {/* Afficher champ de capacité seulement si applicable */}
        {(service.pricing_type === 'per_person' || service.pricing_type === 'per_table') && (
          <input
            type="number"
            min="1"
            value={capacity}
            onChange={e => setCapacity(Number(e.target.value))}
            placeholder={service.pricing_type === 'per_person' ? "Nombre de personnes" : "Nombre de tables"}
            required
          />
        )}

        <p><strong>Prix total :</strong> {finalPrice} DA</p>

        <button type="submit" style={{ padding: '10px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '6px' }}>
          Confirmer la réservation
        </button>
      </form>
    </div>
  );
};

export default ReservationPage;
