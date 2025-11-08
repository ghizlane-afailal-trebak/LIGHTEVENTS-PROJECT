import { useState, useEffect } from "react";
import axios from "axios";
import { FaToggleOn, FaToggleOff, FaEdit, FaTrash } from "react-icons/fa";
import './ServicesList.css';

function ServicesListPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/admin/services");
        setServices(response.data);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const toggleActiveStatus = async (id, currentStatus) => {
    try {
      await axios.put(`http://localhost:8000/api/admin/services/${id}/toggle-active`, {
        is_active: !currentStatus,
      });
      setServices(prev =>
        prev.map(service =>
          service.id === id ? { ...service, is_active: !currentStatus } : service
        )
      );
    } catch (error) {
      console.error("Error updating active status:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        await axios.delete(`http://localhost:8000/api/admin/services/${id}`);
        setServices(prev => prev.filter(service => service.id !== id));
      } catch (error) {
        console.error("Error deleting service:", error);
      }
    }
  };

  return (
    <div className="services-management">
      <div className="services-header">
        <h2>All Services</h2>
      </div>

      {loading ? (
        <div className="loading">Loading services...</div>
      ) : (
        <div className="services-table-container">
          <table className="services-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Price</th>
                <th>Per Person</th>
                <th>Per Table</th>
                <th>Image</th>
                <th>Active</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.length > 0 ? (
                services.map((service) => (
                  <tr key={service.id}>
                    <td>{service.title}</td>
                    <td className="description-cell">{service.description}</td>
                    <td>{service.pricing_type === "global" ? `$${service.price}` : '-'}</td>
                    <td>{service.pricing_type === "per_person" ? `$${service.price_per_person}` : '-'}</td>
                    <td>{service.pricing_type === "per_table" ? `$${service.price_per_table}` : '-'}</td>
                    <td>
                      {service.image && (
                        <img 
                          src={service.image} 
                          alt={service.title} 
                          className="service-image" 
                        />
                      )}
                    </td>
                    <td>
                      <span className={`status-badge ${service.is_active ? 'active' : 'inactive'}`}>
                        {service.is_active ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td>{service.category ? service.category.name : 'Uncategorized'}</td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          onClick={() => toggleActiveStatus(service.id, service.is_active)}
                          className={`toggle-btn ${service.is_active ? 'active' : ''}`}
                          title={service.is_active ? 'Deactivate' : 'Activate'}
                        >
                          {service.is_active ? <FaToggleOn /> : <FaToggleOff />}
                        </button>
                        <button 
                          className="edit-btn"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button 
                          onClick={() => handleDelete(service.id)}
                          className="delete-btn"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="no-results">No services found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ServicesListPage;