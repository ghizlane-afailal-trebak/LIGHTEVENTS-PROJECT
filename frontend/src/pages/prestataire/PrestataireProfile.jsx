import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "../auth/axios";
import "./ProviderProfile.css";

import {
  FiHome,
  FiCalendar,
  FiUser,
  FiPlusCircle,
  FiSave,
  FiPhone,
  FiMail
} from "react-icons/fi";

function ProviderProfile() {
  const { id: providerId } = useParams();
  const [isNavOpen, setIsNavOpen] = useState(true);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone_number: ""
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    if (!providerId) return;

    axios
      .get(`http://localhost:8000/api/prestataire/profile/${providerId}`)
      .then((response) => {
        setProfile(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading profile:", error);
        setLoading(false);
      });
  }, [providerId]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .put(`http://localhost:8000/api/prestataire/profile/${providerId}`, profile)
      .then(() => {
        setMessage("Profile updated successfully!");
        setEditMode(false);
        setTimeout(() => setMessage(""), 3000);
      })
      .catch((error) => {
        console.error("Error updating profile:", error);
        setMessage("Error updating profile");
      });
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
      {/* Sidebar Navigation */}
      <aside className={`sidebar ${isNavOpen ? "open" : "closed"}`}>
        <button className="toggle-nav" onClick={() => setIsNavOpen(!isNavOpen)}>
          {isNavOpen ? "◄" : "►"}
        </button>

        <nav className="nav-menu">
          <Link to={`/provider/dashboard/${providerId}`} className="nav-item">
            <FiHome className="nav-icon" />
            {isNavOpen && <span>Dashboard</span>}
          </Link>

          <Link to={`/provider/${providerId}/services`} className="nav-item">
            <FiCalendar className="nav-icon" />
            {isNavOpen && <span>My Services</span>}
          </Link>

          <Link to={`/provider/profile/${providerId}`} className="nav-item active">
            <FiUser className="nav-icon" />
            {isNavOpen && <span>My Profile</span>}
          </Link>

          <Link to="/provider/create-service" className="nav-item">
            <FiPlusCircle className="nav-icon" />
            {isNavOpen && <span>Add Service</span>}
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-content">
        <div className="profile-container">
          <div className="profile-header">
            <h1 className="dashboard-title">My Profile</h1>
            {!editMode && (
              <button className="edit-btn" onClick={() => setEditMode(true)}>
                Edit Profile
              </button>
            )}
          </div>

          {message && (
            <div className={`message ${message.includes("Error") ? "error" : "success"}`}>
              {message}
            </div>
          )}

          <div className="profile-card">
            {editMode ? (
              <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-group">
                  <label>
                    <FiUser className="input-icon" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <FiMail className="input-icon" />
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <FiPhone className="input-icon" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone_number"
                    value={profile.phone_number || ""}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="save-btn">
                    <FiSave /> Save Changes
                  </button>
                  <button type="button" className="cancel-btn" onClick={() => setEditMode(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-info">
                <div className="info-item">
                  <FiUser className="info-icon" />
                  <div>
                    <span className="info-label">Name:</span>
                    <span className="info-value">{profile.name}</span>
                  </div>
                </div>

                <div className="info-item">
                  <FiMail className="info-icon" />
                  <div>
                    <span className="info-label">Email:</span>
                    <span className="info-value">{profile.email}</span>
                  </div>
                </div>

                <div className="info-item">
                  <FiPhone className="info-icon" />
                  <div>
                    <span className="info-label">Phone:</span>
                    <span className="info-value">
                      {profile.phone_number || "Not provided"}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default ProviderProfile;
