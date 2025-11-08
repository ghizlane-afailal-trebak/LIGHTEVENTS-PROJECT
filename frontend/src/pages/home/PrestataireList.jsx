import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUserTie, FaTrashAlt, FaHistory, FaSpinner } from "react-icons/fa";
import './PrestataireList.css';

const PrestataireList = ({ searchTerm = "" }) => {
  const [prestataires, setPrestataires] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProviders();
  }, []);

  const fetchProviders = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:8000/api/users");
      // Filter only service providers
      const filteredPrestataires = response.data.filter(
        user => user.role === "prestataire" && 
        (user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
         user.email.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setPrestataires(filteredPrestataires);
    } catch (err) {
      console.error("Error fetching service providers:", err);
      setError("Failed to load service providers");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveProviderRole = async (id) => {
    if (window.confirm("Are you sure you want to remove this user's provider role?")) {
      try {
        await axios.put(`http://localhost:8000/api/admin/users/${id}/remove-provider-role`);
        fetchProviders();
      } catch (err) {
        console.error("Error removing provider role:", err);
        alert("Failed to remove provider role");
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <FaSpinner className="spinner" /> Loading providers...
      </div>
    );
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="prestataire-list-container">
      <div className="table-header">
        <h2><FaUserTie /> Service Providers</h2>
        <p>{prestataires.length} providers found</p>
      </div>

      <div className="table-responsive">
        <table className="prestataire-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {prestataires.length > 0 ? (
              prestataires.map((prestataire) => (
                <tr key={prestataire.id}>
                  <td>{prestataire.id}</td>
                  <td>{prestataire.name}</td>
                  <td>{prestataire.email}</td>
                  <td>
                    <span className={`status-badge ${prestataire.status || 'active'}`}>
                      {prestataire.status || 'active'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        onClick={() => handleRemoveProviderRole(prestataire.id)}
                        className="btn-remove"
                        title="Remove Provider Role"
                      >
                        <FaTrashAlt /> Remove Role
                      </button>
                      <button 
                        onClick={() => navigate(`/admin/providers/${prestataire.id}/history`)}
                        className="btn-history"
                        title="View History"
                      >
                        <FaHistory /> History
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-results">
                  No service providers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PrestataireList;