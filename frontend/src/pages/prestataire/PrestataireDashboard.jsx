import React, { useEffect, useState } from "react";
import axios from "../auth/axios";
import { useParams , Link} from "react-router-dom";
import { FiHome, FiCalendar, FiUser, FiPlusCircle, FiStar, FiTrendingUp, FiClock } from "react-icons/fi";

import "./PrestataireDashboard.css";
  
const PrestataireDashboard = () => {
  const { prestataireId } = useParams();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isNavOpen, setIsNavOpen] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/prestataire/${prestataireId}/dashboard`)
      .then((response) => {
        setDashboard(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur de chargement du dashboard", error);
        setLoading(false);
      });
  }, [prestataireId]);

  if (loading) return <div className="loading-screen">Chargement...</div>;

  return (
    <div className="dashboard-container">
    
      
      <div className="dashboard-layout">
        <aside className={`sidebar ${isNavOpen ? 'open' : 'closed'}`}>
          <button className="toggle-nav" onClick={() => setIsNavOpen(!isNavOpen)}>
            {isNavOpen ? '◄' : '►'}
          </button>
          
          <nav className="nav-menu">
            <Link to={`/prestataire/dashboard/${prestataireId}`} className="nav-item">
              <FiHome className="nav-icon" />
              {isNavOpen && <span>Dashboard</span>}
            </Link>
            
            <Link to={`/prestataire/${prestataireId}/my-services`} className="nav-item">
              <FiCalendar className="nav-icon" />
              {isNavOpen && <span>My Services</span>}
            </Link>
            
            <Link to={`/prestataire/profile/${prestataireId}`} className="nav-item">
              <FiUser className="nav-icon" />
              {isNavOpen && <span>My Profile</span>}
            </Link>
            
            <Link to="/prestataire/create-service" className="nav-item">
              <FiPlusCircle className="nav-icon" />
              {isNavOpen && <span>Add Service</span>}
            </Link>
          </nav>
        </aside>

        <main className="dashboard-content">
          <h1 className="dashboard-title">Dashboard Prestataire</h1>

          <div className="stats-grid">
            <StatCard 
              title="Total Réservations" 
              value={dashboard.total_bookings} 
              icon={<FiTrendingUp />}
            />
            <StatCard 
              title="Confirmées" 
              value={dashboard.confirmed_bookings} 
              icon={<FiStar />}
            />
            <StatCard 
              title="En Attente" 
              value={dashboard.pending_bookings} 
              icon={<FiClock />}
            />
          </div>

          <div className="dashboard-section">
            <h2 className="section-title">Moyenne des avis : {dashboard.average_rating}⭐</h2>
          </div>

          <div className="dashboard-section">
            <h2 className="section-title">Réservations à venir</h2>
            <ul className="reservation-list">
              {dashboard.upcoming_reservations.map((b, idx) => (
                <li key={idx} className="reservation-item">
                  Réservation #{b.id} pour le {b.date}
                </li>
              ))}
            </ul>
          </div>

          <div className="dashboard-section">
            <h2 className="section-title">Avis récents</h2>
            <ul className="reviews-list">
              {dashboard.recent_reviews.map((r) => (
                <li key={r.id} className="review-item">
                  ⭐ {r.rating} - {r.comment}
                </li>
              ))}
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="stat-card">
    <div className="stat-icon">{icon}</div>
    <h3 className="stat-title">{title}</h3>
    <p className="stat-value">{value}</p>
  </div>
);

export default PrestataireDashboard;