import { useEffect, useState } from "react";
import { apiPublic } from '../auth/axios';
import './AdminDashboard.css';
import Navbar from './NavbarAdmin'; // Assurez-vous que le chemin est correct

export default function AdminDashboard() {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        apiPublic.get("/admin/dashboard")
            .then(response => {
                setData(response.data);
                setIsLoading(false);
            })
            .catch(error => {
                setError("Impossible de charger les données.");
                setIsLoading(false);
            });
    }, []);
    
    if (isLoading) return <div className="loading">Chargement...</div>;
    if (error) return <div className="error">{error}</div>;

    return ( 
        <>
            <header className="header">
                <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
                    {sidebarOpen ? '×' : '☰'}
                </button>
                <h1>  Dashboard Admin <span className="project-name">LightEvents</span></h1>
            </header>

            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            
            <main className="main-content">
                <div className="dashboard-containe">
                <h2>Tableau de Bord</h2>
         <div className="stats">
    {/* Utilisateurs */}
           <div className="stat" data-percentage={Math.min(100, (data?.total_users || 0) / 100)}>
        Total Utilisateurs: {data?.total_users || 0}
          </div>
    
    {/* Événements */}
       <div className="stat" data-percentage={Math.min(100, (data?.total_events || 0) / 20)}>
        Total Événements: {data?.total_events || 0}
        </div>
    
    {/* Réservations */}
             <div className="stat" data-percentage={Math.min(100, (data?.total_bookings || 0) / 50)}>
        Total Réservations: {data?.total_bookings || 0}
        </div>
    
    {/* Réservations en attente */}
             <div className="stat" data-percentage={data?.total_bookings ? Math.min(100, (data?.pending_bookings || 0) / data.total_bookings * 100) : 0}>
        Réservations en attente: {data?.pending_bookings || 0}
           </div>
    
    {/* Réservations confirmées */}
         <div className="stat" data-percentage={data?.total_bookings ? Math.min(100, (data?.confirmed_bookings || 0) / data.total_bookings * 100) : 0}>
        Réservations confirmées: {data?.confirmed_bookings || 0}
          </div>
    
    {/* Réservations annulées */}
           <div className="stat" data-percentage={data?.total_bookings ? Math.min(100, (data?.cancelled_bookings || 0) / data.total_bookings * 100) : 0}>
        Réservations annulées: {data?.cancelled_bookings || 0}
          </div>
    
    {/* Prestataires actifs */}
           <div className="stat" data-percentage={Math.min(100, (data?.active_providers || 0) / 20)}>
        Prestataires actifs: {data?.active_providers || 0}
        </div>
    
    {/* Revenus totaux */}
              <div className="stat" data-percentage={Math.min(100, (data?.total_revenue || 0) / 5000)}>
        Revenus totaux: {data?.total_revenue || 0} MAD
            </div>
</div>
                    <h3>Réservations Récentes</h3>
                    {data?.recent_bookings?.length > 0 ? (
                        <ul>
                            {data.recent_bookings.map(booking => (
                                <li key={booking.id}>
                                    Réservation #{booking.id} - {booking.status} - 
                                    {booking.user?.name} - {booking.service?.name}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>Aucune réservation récente.</p>
                    )}

                    <h3>Alertes</h3>
                    <div className="alerts">
                        <div className="alert">Nouveaux prestataires: {data?.alerts?.new_providers || 0}</div>
                        <div className="alert">Avis négatifs: {data?.alerts?.negative_reviews || 0}</div>
                        <div className="alert">Prestataires en retard: {data?.alerts?.late_providers || 0}</div>
                    </div>
                </div>
            </main>
        </>
    );
}