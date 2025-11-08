import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from './NavbarAdmin';
import './ReservationsDashboard.css';

const ReservationList = () => {
  const [reservations, setReservations] = useState([]);
  const [filters, setFilters] = useState({
    date: "",
    type: "",
    status: ""
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/admin/reservations");
      const bookingServices = response.data.booking_services || [];
      const bookingEvents = response.data.booking_events || [];

      const allReservations = [
        ...bookingServices.map(res => ({ 
          ...res, 
          type: "service",
          reservation_date: res.booking_date || "N/A"
        })),
        ...bookingEvents.map(res => ({ 
          ...res, 
          type: "event",
          reservation_date: res.event_date || "N/A"
        }))
      ];

      setReservations(allReservations);
    } catch (error) {
      console.error("Error fetching reservations:", error);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleStatusChange = async (id, type, newStatus) => {
    if (window.confirm(`Change status to ${newStatus}?`)) {
      try {
        await axios.put(`http://localhost:8000/api/admin/reservations/${id}/${type}`, { 
          status: newStatus 
        });
        fetchReservations();
      } catch (error) {
        console.error("Error updating status:", error);
      }
    }
  };

  const filteredReservations = reservations.filter(reservation => {
    return (
      (filters.date ? reservation.reservation_date.includes(filters.date) : true) &&
      (filters.type ? reservation.type === filters.type : true) &&
      (filters.status ? reservation.status === filters.status : true)
    );
  });

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? '×' : '☰'}
        </button>
        <h1>Reservation Management <span className="project-name">LightEvents</span></h1>
      </header>

      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <main className={`main-content ${sidebarOpen ? 'shifted' : ''}`}>
        <div className="dashboard-conta">
          <div className="reservations-header">
            <h2>Reservation List</h2>
          </div>

          <div className="filters-conta">
            <div className="filter-group">
              <label>Date:</label>
              <input 
                type="date" 
                name="date" 
                value={filters.date} 
                onChange={handleFilterChange} 
              />
            </div>

            <div className="filter-group">
              <label>Type:</label>
              <select 
                name="type" 
                value={filters.type} 
                onChange={handleFilterChange}
              >
                <option value="">All Types</option>
                <option value="event">Event</option>
                <option value="service">Service</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Status:</label>
              <select 
                name="status" 
                value={filters.status} 
                onChange={handleFilterChange}
              >
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="canceled">Canceled</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="reservations-table-container">
            <table className="reservations-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Client</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Details</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReservations.length > 0 ? (
                  filteredReservations.map((reservation) => (
                    <tr key={reservation.id}>
                      <td>{reservation.id}</td>
                      <td>{reservation.user?.name || "Unknown"}</td>
                      <td>{new Date(reservation.reservation_date).toLocaleDateString()}</td>
                      <td className="capitalize">{reservation.type}</td>
                      <td>
                        {reservation.type === "event" 
                          ? reservation.event?.title || "N/A"
                          : reservation.service?.title || "N/A"}
                      </td>
                      <td>{reservation.price ? `${reservation.price} DA` : "N/A"}</td>
                      <td>
                        <span className={`status-badge ${reservation.status}`}>
                          {reservation.status}
                        </span>
                      </td>
                      <td className="actions">
                        <div className="action-buttons">
                          {reservation.status !== "confirmed" && (
                            <button 
                              className="btn-confirm"
                              onClick={() => handleStatusChange(reservation.id, reservation.type, "confirmed")}
                            >
                              Confirm
                            </button>
                          )}
                          {reservation.status !== "canceled" && (
                            <button 
                              className="btn-cancel"
                              onClick={() => handleStatusChange(reservation.id, reservation.type, "canceled")}
                            >
                              Cancel
                            </button>
                          )}
                          {reservation.status !== "completed" && reservation.status === "confirmed" && (
                            <button 
                              className="btn-complete"
                              onClick={() => handleStatusChange(reservation.id, reservation.type, "completed")}
                            >
                              Complete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="no-results">
                      No reservations found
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
};

export default ReservationList;