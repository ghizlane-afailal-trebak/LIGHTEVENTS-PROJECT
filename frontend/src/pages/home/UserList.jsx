import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from './NavbarAdmin';
import './UsersDashboard.css';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/users");
      setUsers(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération des utilisateurs", error);
    }
  };

  // Fonctions de gestion des utilisateurs
  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) {
      try {
        await axios.delete(`http://localhost:8000/api/users/${id}`);
        setUsers(users.filter((user) => user.id !== id));
      } catch (error) {
        console.error("Erreur lors de la suppression de l'utilisateur", error);
      }
    }
  };

  const handleSuspend = async (id) => {
    try {
      await axios.put(`http://localhost:8000/api/users/${id}/suspend`, {
        status: "suspended",
      });
      fetchUsers();
      alert("Utilisateur suspendu avec succès");
    } catch (error) {
      console.error("Erreur lors de la suspension de l'utilisateur", error);
    }
  };

  const handleReactivate = async (id) => {
    try {
      await axios.put(`http://localhost:8000/api/admin/users/${id}/reactivate`);
      fetchUsers();
      alert("Utilisateur réactivé avec succès !");
    } catch (error) {
      console.error("Erreur lors de la réactivation:", error);
    }
  };

  const handleAssignPrestataire = async (id) => {
    try {
      await axios.put(`http://localhost:8000/api/users/${id}/assign-prestataire`, {
        role: "prestataire",
      });
      fetchUsers();
      alert("Rôle prestataire attribué avec succès");
    } catch (error) {
      console.error("Erreur lors de l'attribution du rôle prestataire", error);
    }
  };

  const handleRemoveProviderRole = async (id) => {
    try {
      await axios.put(`http://localhost:8000/api/admin/users/${id}/remove-provider-role`);
      fetchUsers();
      alert("Le rôle de prestataire a été retiré !");
    } catch (error) {
      console.error("Erreur lors de la suppression du rôle de prestataire:", error);
    }
  };
  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? '×' : '☰'}
        </button>
        <h1>Gestion des Utilisateurs <span className="project-name">LightEvents</span></h1>
      </header>

      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <main className={`main-content ${sidebarOpen ? 'shifted' : ''}`}>
        <div className="dashboard-contai">
          <div className="users-header">
            <h2>Liste des Utilisateurs</h2>
          </div>

          <div className="users-table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nom</th>
                  <th>Email</th>
                  <th>Rôle</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge ${user.role}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      {user.status === 'active' ? (
                        <span className="status-badge active">Actif</span>
                      ) : (
                        <span className="status-badge suspended">Suspendu</span>
                      )}
                    </td>
                    <td className="actions">
                      {user.role !== "admin" && (
                        <div className="action-buttons">
                          <button 
                            className="btn-delete"
                            onClick={() => handleDelete(user.id)}
                          >
                            Supprimer
                          </button>
                          
                          {user.status !== "suspended" ? (
                            <button 
                              className="btn-suspend"
                              onClick={() => handleSuspend(user.id)}
                            >
                              Suspendre
                            </button>
                          ) : (
                            <button 
                              className="btn-reactivate"
                              onClick={() => handleReactivate(user.id)}
                            >
                              Réactiver
                            </button>
                          )}
                          
                          {user.role !== "prestataire" ? (
                            <button 
                              className="btn-assign"
                              onClick={() => handleAssignPrestataire(user.id)}
                            >
                              Prestataire
                            </button>
                          ) : (
                            <button 
                              className="btn-remove"
                              onClick={() => handleRemoveProviderRole(user.id)}
                            >
                              Retirer rôle
                            </button>
                          )}
                        </div>
                      )}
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

export default UserList;