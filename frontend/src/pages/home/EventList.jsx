import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from './NavbarAdmin';
import './EventsDashboard.css'; 

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/admin/events")
      .then((response) => {
        setEvents(response.data);
      })
      .catch((error) => console.error("Erreur:", error));
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet événement ?")) {
      axios
        .delete(`http://localhost:8000/api/admin/events/${id}`)
        .then(() => {
          setEvents(events.filter((event) => event.id !== id));
        })
        .catch((error) => console.error("Erreur:", error));
    }
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? '×' : '☰'}
        </button>
        <h1>Gestion des Événements <span className="project-name">LightEvents</span></h1>
      </header>

      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <main className={`main-content ${sidebarOpen ? 'shifted' : ''}`}>
        <div className="dashboard-container">
          <div className="events-header">
            <h2>Liste des événements</h2>
            <Link to="/admin/events/create" className="btn-add">
              <button>+ Ajouter un événement</button>
            </Link>
          </div>

          <div className="events-table-container">
            <table className="events-table">
              <thead>
                <tr>
                  <th>Titre</th>
                  <th>Catégorie</th>
                  <th>Date</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td>{event.title}</td>
                    <td>{event.category}</td>
                    <td>{new Date(event.date).toLocaleDateString()}</td>
                    <td>
                      <span className={`status-badge ${event.status === 'actif' ? 'active' : 'inactive'}`}>
                        {event.status}
                      </span>
                    </td>
                    <td className="actions">
                      <Link to={`/admin/events/edit/${event.id}`} className="btn-edit">
                        <button>Modifier</button>
                      </Link>
                      <button onClick={() => handleDelete(event.id)} className="btn-delete">
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EventList;