import React from 'react';
import ReservationForm from '../components/ReservationForm';

const ReservationPage = () => {
  return (
    <main className="reservation-page">
      <div className="container">
        <h1>Réservez votre événement</h1>
        <ReservationForm />
      </div>
    </main>
  );
};

export default ReservationPage;