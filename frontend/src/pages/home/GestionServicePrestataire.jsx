import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import Navbar from './NavbarAdmin';
import PrestataireList from "./PrestataireList";
import CreateCategoryForm from "./CreateCategoryForm";
import ServicesListPage from "./ServicesListPage";
import { FaUsers, FaPlusCircle, FaClipboardList, FaSearch, FaTimes, FaBars } from 'react-icons/fa';
import './ServiceManagement.css';

function ServiceManagement() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('providers');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    // Vous pouvez ajouter ici la logique de filtrage
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <FaTimes /> : <FaBars />}
        </button>
        <h1>Service Provider Management <span className="project-name">LightEvents</span></h1>
      </header>

      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <main className={`main-content ${sidebarOpen ? 'shifted' : ''}`}>
        <div className="dashboard-cor">
          <div className="management-header">
            <h2>Service Provider Administration</h2>
            <p className="page-description">
              Manage providers, service categories, and available services
            </p>
            
            <div className="search-bar">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search providers, services..."
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
          </div>

          <div className="management-tabs">
            <button 
              className={`tab-btn ${activeTab === 'providers' ? 'active' : ''}`}
              onClick={() => setActiveTab('providers')}
            >
              <FaUsers className="tab-icon" /> Providers
            </button>
            <button 
              className={`tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
              onClick={() => setActiveTab('categories')}
            >
              <FaPlusCircle className="tab-icon" /> Categories
            </button>
            <button 
              className={`tab-btn ${activeTab === 'services' ? 'active' : ''}`}
              onClick={() => setActiveTab('services')}
            >
              <FaClipboardList className="tab-icon" /> Services
            </button>
          </div>

          <div className="management-content">
            {activeTab === 'providers' && (
              <section className="management-section">
                <div className="section-header">
                  <h3><FaUsers className="section-icon" /> Providers List</h3>
                  <button 
                    className="btn-add"
                    onClick={() => navigate('/admin/providers/add')}
                  >
                    <FaPlusCircle /> Add Provider
                  </button>
                </div>
                <div className="section-content">
                  <PrestataireList searchTerm={searchTerm} />
                </div>
              </section>
            )}

            {activeTab === 'categories' && (
              <section className="management-section">
                <div className="section-header">
                  <h3><FaPlusCircle className="section-icon" /> Service Categories</h3>
                </div>
                <div className="section-content">
                  <CreateCategoryForm />
                </div>
              </section>
            )}

            {activeTab === 'services' && (
              <section className="management-section">
                <div className="section-header">
                  <h3><FaClipboardList className="section-icon" /> Services List</h3>
                  <button 
                    className="btn-add"
                    onClick={() => navigate('/admin/services/add')}
                  >
                    <FaPlusCircle /> Add Service
                  </button>
                </div>
                <div className="section-content">
                  <ServicesListPage searchTerm={searchTerm} />
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default ServiceManagement;