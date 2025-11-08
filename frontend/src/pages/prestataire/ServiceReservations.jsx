import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { 
  FiHome, 
  FiCalendar, 
  FiUser, 
  FiPlusCircle,
  FiMail,
  FiPhone,
  FiDollarSign,
  FiClock
} from "react-icons/fi";
import "./ServiceReservations.css";

function ServiceReservations() {
  const { serviceId } = useParams();
  const [reservations, setReservations] = useState([]);
  const [isNavOpen, setIsNavOpen] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/prestataire/services/${serviceId}/reservations`)
      .then((res) => {
        setReservations(res.data);
      })
      .catch((err) => {
        console.error("Erreur lors du chargement des réservations :", err);
      });
  }, [serviceId]);

  const getStatusBadge = (status) => {
    switch(status.toLowerCase()) {
      case 'confirmée':
        return <span className="status-confirmed">{status}</span>;
      case 'en attente':
        return <span className="status-pending">{status}</span>;
      case 'annulée':
        return <span className="status-cancelled">{status}</span>;
      default:
        return status;
    }
  };

  return (
    <div className="dashboard-container">
      {/* Barre latérale */}
      <aside className={`sidebar ${isNavOpen ? 'open' : 'closed'}`}>
        <button className="toggle-nav" onClick={() => setIsNavOpen(!isNavOpen)}>
          {isNavOpen ? '◄' : '►'}
        </button>
        
        <nav className="nav-menu">
          <Link to="/prestataire/dashboard" className="nav-item">
            <FiHome className="nav-icon" />
            {isNavOpen && <span>Tableau de bord</span>}
          </Link>
          
          <Link to="/prestataire/services" className="nav-item">
            <FiCalendar className="nav-icon" />
            {isNavOpen && <span>Mes Services</span>}
          </Link>
          
          <Link to="/prestataire/profile" className="nav-item">
            <FiUser className="nav-icon" />
            {isNavOpen && <span>Mon Profil</span>}
          </Link>
          
          <Link to="/prestataire/create-service" className="nav-item">
            <FiPlusCircle className="nav-icon" />
            {isNavOpen && <span>Créer Service</span>}
          </Link>
        </nav>
      </aside>

      {/* Contenu principal */}
      <main className="dashboard-content">
        <div className="reservation-content">
          <h2 className="reservation-title">
            <FiCalendar /> Réservations du Service #{serviceId}
          </h2>
          
          <div className="reservation-table-container">
            <table className="reservation-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th><FiUser /> Nom Client</th>
                  <th><FiMail /> Email</th>
                  <th><FiPhone /> Téléphone</th>
                  <th><FiClock /> Date</th>
                  <th><FiDollarSign /> Prix</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {reservations.length > 0 ? (
                  reservations.map((res) => (
                    <tr key={res.id}>
                      <td>{res.id}</td>
                      <td>{res.user?.name || 'N/A'}</td>
                      <td>{res.user?.email || 'N/A'}</td>
                      <td>{res.user?.phone_number || "N/A"}</td>
                      <td>{new Date(res.reservation_date).toLocaleDateString()}</td>
                      <td>{res.price} DA</td>
                      <td>{getStatusBadge(res.status)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="empty-reservations">
                      Aucune réservation trouvée.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ServiceReservations;