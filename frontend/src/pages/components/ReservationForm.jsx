import React, { useState } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import ReservationPDF from './ReservationPDF';
import './reservation.css';

const ReservationForm = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    date: '',
    eventType: 'mariage',
    services: []
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Réservation soumise:', formData);
  };

  return (
    <div className="reservation-container">
      <form onSubmit={handleSubmit}>
        <h2>Formulaire de Réservation</h2>
        
        <div className="form-group">
          <label>Nom complet:</label>
          <input type="text" name="nom" value={formData.nom} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Date de l'événement:</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Type d'événement:</label>
          <select name="eventType" value={formData.eventType} onChange={handleChange}>
            <option value="mariage">Mariage</option>
            <option value="anniversaire">Anniversaire</option>
            <option value="entreprise">Événement Académique</option>
          </select>
        </div>

        <button type="submit" className="submit-btn">Réserver</button>
      </form>

      {formData.nom && (
        <div className="pdf-section">
          <PDFDownloadLink
            document={<ReservationPDF data={formData} />}
            fileName={`reservation_${formData.nom.replace(' ', '_')}.pdf`}
            className="pdf-btn"
          >
            {({ loading }) => loading ? 'Génération du PDF...' : 'Télécharger la confirmation'}
          </PDFDownloadLink>
        </div>
      )}
    </div>
  );
};

export default ReservationForm;