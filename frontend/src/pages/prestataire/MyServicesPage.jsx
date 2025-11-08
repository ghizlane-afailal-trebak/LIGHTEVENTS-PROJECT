import { useEffect, useState } from "react";
import axios from "../auth/axios";
import { useParams, useNavigate, Link } from "react-router-dom";
import { 
  FiHome, 
  FiCalendar, 
  FiUser, 
  FiPlusCircle,
  FiToggleLeft,
  FiToggleRight,
  FiEye
} from "react-icons/fi";
import "./MyServicesPage.css";


function MyServicesPage() {
  const { prestataireId } = useParams();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isNavOpen, setIsNavOpen] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/prestataire/${prestataireId}/services`)
      .then((res) => {
        setServices(res.data || []); // Ensure we always have an array
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching services:", err);
        setLoading(false);
        setServices([]); // Set empty array on error
      });
  }, [prestataireId]);

  const toggleActive = async (id, currentStatus) => {
    try {
      await axios.put(`http://localhost:8000/api/admin/services/${id}/toggle-active`, {
        is_active: !currentStatus,
      });
      setServices((prev) =>
        prev.map((s) =>
          s.id === id ? { ...s, is_active: !currentStatus } : s
        )
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-screen">Loading...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Navigation Sidebar */}
      <aside className={`sidebar ${isNavOpen ? 'open' : 'closed'}`}>
        <button className="toggle-nav" onClick={() => setIsNavOpen(!isNavOpen)}>
          {isNavOpen ? '◄' : '►'}
        </button>
        
        <nav className="nav-menu">
          <Link to={`/prestataire/dashboard/${prestataireId}`} className="nav-item">
            <FiHome className="nav-icon" />
            {isNavOpen && <span>Dashboard</span>}
          </Link>
          
          <Link to={`/prestataire/${prestataireId}/my-services`} className="nav-item active">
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




      {/* Main Content */}
      <main className="dashboard-content">
        <div className="services-container">
          <h1 className="dashboard-title">My Services</h1>
          
          <div className="services-header">
            <Link to="/prestataire/create-service" className="add-service-btn">
              <FiPlusCircle /> Add New Service
            </Link>
          </div>

          <div className="services-table-container">
            <table className="services-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Pricing Type</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.length > 0 ? (
                  services.map((service) => (
                    <tr key={service.id}>
                      <td>{service.title || 'N/A'}</td>
                      <td className="capitalize">
                        {service.pricing_type ? service.pricing_type.replace(/_/g, ' ') : 'N/A'}
                      </td>
                      <td>
                        {service.pricing_type === "global" && service.price && `$${service.price}`}
                        {service.pricing_type === "per_personne" && service.price_per_person && `$${service.price_per_person}/person`}
                        {service.pricing_type === "per_table" && service.price_per_table && `$${service.price_per_table}/table`}
                        {!service.pricing_type && 'N/A'}
                      </td>
                      <td>
                        <span className={`status-badge ${service.is_active ? 'active' : 'inactive'}`}>
                          {service.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="actions-cell">
                        <button 
                          onClick={() => toggleActive(service.id, service.is_active)}
                          className="toggle-btn"
                        >
                          {service.is_active ? <FiToggleLeft /> : <FiToggleRight />}
                          {service.is_active ? ' Deactivate' : ' Activate'}
                        </button>
                        <button 
                          onClick={() => navigate(`/prestataire/services/${service.id}/reservations`)}
                          className="view-btn"
                        >
                          <FiEye /> View Bookings
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="no-services">
                      No services found. Create your first service!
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

export default MyServicesPage;