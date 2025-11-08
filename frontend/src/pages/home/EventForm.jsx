import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from './NavbarAdmin';
import './EventForm.css'; 

const EventForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    category: "",
    services: [],
    price: "",
    status: "actif"
  });

  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:8000/api/admin/events/${id}`)
        .then((response) => {
          setEventData(response.data);
        })
        .catch((error) => console.error("Erreur:", error));
    }
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEventData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const method = id ? "put" : "post";
    const url = id
      ? `http://localhost:8000/api/admin/events/${id}`
      : "http://localhost:8000/api/admin/events";

    axios({
      method,
      url,
      data: eventData,
    })
      .then(() => {
        navigate("/admin/events");
      })
      .catch((error) => console.error("Erreur:", error));
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? '×' : '☰'}
        </button>
        <h1>{id ? "Modifier Événement" : "Créer Événement"} <span className="project-name">LightEvents</span></h1>
      </header>

      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <main className={`main-content ${sidebarOpen ? 'shifted' : ''}`}>
        <div className="dashboard-contain">
          <form className="event-form" onSubmit={handleSubmit}>
            <h2 className="form-title">{id ? "Modifier l'événement" : "Créer un nouvel événement"}</h2>
            
            <div className="form-grid">
              <div className="form-group">
                <label>Titre *</label>
                <input
                  type="text"
                  name="title"
                  value={eventData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  name="date"
                  value={eventData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Lieu *</label>
                <input
                  type="text"
                  name="location"
                  value={eventData.location}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Catégorie *</label>
                <select
                  name="category"
                  value={eventData.category}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Sélectionnez une catégorie</option>
                  <option value="wedding">Mariage</option>
                  <option value="academic">Académique</option>
                  <option value="birthday">Anniversaire</option>
                  <option value="corporate">Entreprise</option>
                </select>
              </div>

              <div className="form-group">
                <label>Prix (MAD)</label>
                <input
                  type="number"
                  name="price"
                  value={eventData.price}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Statut</label>
                <select
                  name="status"
                  value={eventData.status}
                  onChange={handleInputChange}
                >
                  <option value="actif">Actif</option>
                  <option value="inactif">Inactif</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={eventData.description}
                  onChange={handleInputChange}
                  required
                  rows="5"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={() => navigate("/admin/events")}>
                Annuler
              </button>
              <button type="submit" className="btn-submit">
                {id ? "Mettre à jour" : "Créer l'événement"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default EventForm;