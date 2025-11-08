import React, { useState } from "react"; import { Link } from "react-router-dom"; import { FaBars, FaTimes, FaTachometerAlt, FaCalendarAlt, FaPlusCircle, FaUserCog, FaClipboardList, FaGift, FaUserPlus, FaTools } from "react-icons/fa";
const Navbar = ({ sidebarOpen, setSidebarOpen }) => {
    const [activeLink, setActiveLink] = useState("");

    const closeSidebar = () => {
        setSidebarOpen(false);
    };

    return (
        <>
            {/* Overlay pour cliquer en dehors de la sidebar */}
            {sidebarOpen && (
                <div className="sidebar-overlay" onClick={closeSidebar}></div>
            )}

            {/* Sidebar/Navbar */}
            <nav className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <h2>LightEvents</h2>
                    <p>Admin Dashboard</p>
                </div>

                <ul className="sidebar-menu">
                <li className={activeLink === "dashboard" ? "active" : ""} onClick={() => setActiveLink("dashboard")}>
                    <Link to="/admin/dashboard">
                        <FaTachometerAlt className="icon" />
                        <span>Tableau de Bord</span>
                    </Link>
                </li>

                <li className="menu-title">Gestion des Événements</li>
                <li className={activeLink === "events" ? "active" : ""} onClick={() => setActiveLink("events")}>
                    <Link to="/admin/events">
                        <FaCalendarAlt className="icon" />
                        <span>Événements</span>
                    </Link>
                </li>
                <li className={activeLink === "create-event" ? "active" : ""} onClick={() => setActiveLink("create-event")}>
                    <Link to="/admin/events/create">
                        <FaPlusCircle className="icon" />
                        <span>Ajouter un Événement</span>
                    </Link>
                </li>

                <li className="menu-title">Gestion des Utilisateurs</li>
                <li className={activeLink === "users" ? "active" : ""} onClick={() => setActiveLink("users")}>
                    <Link to="/admin/users">
                        <FaUserCog className="icon" />
                        <span>Utilisateurs</span>
                    </Link>
                </li>
                <li className={activeLink === "register" ? "active" : ""} onClick={() => setActiveLink("register")}>
                    <Link to="/register">
                        <FaUserPlus className="icon" />
                        <span>Inscription</span>
                    </Link>
                </li>

                <li className="menu-title">Réservations</li>
                <li className={activeLink === "reservations" ? "active" : ""} onClick={() => setActiveLink("reservations")}>
                    <Link to="/admin/reservations">
                        <FaClipboardList className="icon" />
                        <span>Réservations</span>
                    </Link>
                </li>

                <li className="menu-title">Offres</li>
                <li className={activeLink === "ready-offers" ? "active" : ""} onClick={() => setActiveLink("ready-offers")}>
                    <Link to="/admin/readyOffers">
                        <FaGift className="icon" />
                        <span>Ready Offers</span>
                    </Link>
                </li>
                <li className={activeLink === "add-offer" ? "active" : ""} onClick={() => setActiveLink("add-offer")}>
                    <Link to="/admin/readyOffersForm">
                        <FaPlusCircle className="icon" />
                        <span>Add New Offer</span>
                    </Link>
                </li>
                <li className="menu-title">category</li>
                <li className={activeLink === "category" ? "active" : ""} onClick={() => setActiveLink("services")}>
                    <Link to="/admin/create-category">
                        <FaTools className="icon" />
                        <span>Add new category</span>
                    </Link>
                </li>
                <li className="menu-title">Services</li>
                <li className={activeLink === "services" ? "active" : ""} onClick={() => setActiveLink("services")}>
                    <Link to="/admin/gestion-service-prestataire">
                        <FaTools className="icon" />
                        <span>Services Prestataires</span>
                    </Link>
                </li>
                
            </ul>
        </nav>
    </>
);
};

export default Navbar;