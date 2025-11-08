import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";

import HomePage from "./pages/home/HomePage";
//import Footer from "./pages/components/Footer";
import ServicesPage from "./pages/home/ServicesPage";
import AnniversairePage from "./pages/home/AnniversairePage";
import WeddingPage from "./pages/home/WeddingPage";
import AcademiqueEvent from "./pages/home/academiqueEvent";
import MeetingEventPage from "./pages/home/meetingEvent";
import CateringPage from "./pages/services/CateringPage";
import DecorationPage from "./pages/services/DecorationPage";
import PhotographyPage from "./pages/services/PhotographyPage";
import VenueBookingPage from "./pages/services/VenueBookingPage";
import MusicPage from "./pages/services/MusicPage";
import AdminDashboard from "./pages/home/AdminDashboard";
import EventList from "./pages/home/EventList";
import EventForm from "./pages/home/EventForm";
import UserList from "./pages/home/UserList";
import ReservationList from "./pages/home/ReservationList";
import ReadyOfferList from "./pages/home/ReadyOfferList";
import ReadyOfferForm from "./pages/home/ReadyOfferForm";
import ReadyOfferEdit from "./pages/home/ReadyOfferEdit";
import ReadyOfferBookings from "./pages/home/ReadyOfferBookings";
import ReadyOfferReviews from "./pages/home/ReadyOfferReviews";
import ReadyOfferDetails from './pages/home/ReadyOfferDetails';
import AboutUs from './pages/home/AboutUs';
import LoginScreen from './pages/auth/LoginScreen';
import ProfileScreen from './pages/auth/ProfileScreen';
import RegisterScreen from './pages/auth/RegisterScreen';
import ForgotPassword from './pages/auth/ForgotPassword';
import PrestataireList from "./pages/home/PrestataireList";
import PrestataireHistorique from "./pages/home/PrestataireHistorique";
import CreateServiceForm from "./pages/prestataire/CreateServiceForm";
import ServicesListPage from "./pages/home/ServicesListPage";
import GestionServicePrestataire from "./pages/home/GestionServicePrestataire";
import PrestataireDashboard from './pages/prestataire/PrestataireDashboard';
import CreateCategoryForm from './pages/home/CreateCategoryForm';
import MyServicesPage from "./pages/prestataire/MyServicesPage";
import ServiceReservations from './pages/prestataire/ServiceReservations';
import PrestataireProfile from './pages/prestataire/PrestataireProfile';
import ServiceCategoryPage from './pages/user/ServiceCategoryPage';
import ReservationPage from './pages/user/ReservationPage';
import EventCategoryPage from "./pages/user/EventCategoryPage";
import ReadyOfferDetailsUser from './pages/user/ReadyOfferDetailsUser'; 
import CustomizedEventForm from './pages/user/CustomizedEventForm'; 


const App = () => {
  return (
    <Router>
      <MainRouter />
    </Router>
  );
};

const MainRouter = () => {
  const location = useLocation();
  const [showCustomizeModal, setShowCustomizeModal] = useState(false);

  // Effet pour gérer l'ouverture automatique du modal après login
  React.useEffect(() => {
    if (location.state?.openCustomizeModal) {
      setShowCustomizeModal(true);
      // Nettoyer l'état pour éviter de rouvrir le modal à chaque navigation
      window.history.replaceState({}, document.title);
    }
  }, [location]);

return( 
  <>
  <Routes>
    {/* Auth */}
    <Route path="/login" element={<LoginScreen />} />
    <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Public pages */}
        <Route path="/" element={
          <>
            <HomePage />
            {showCustomizeModal && (
              <div className="modal-overlay">
                <div className="modal-content">
                  <button onClick={() => setShowCustomizeModal(false)}>×</button>
                  <CustomizedEventForm />
                </div>
              </div>
            )}
          </>
        } />

        <Route path="/services/catering" element={<CateringPage />} />
        <Route path="/services/decoration" element={<DecorationPage />} />
        <Route path="/services/photography" element={<PhotographyPage />} />
        <Route path="/services/venue-booking" element={<VenueBookingPage />} />
        <Route path="/services/music" element={<MusicPage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/reservation" element={<ReservationPage />} />
        <Route path="/wedding" element={<WeddingPage />} />
        <Route path="/academiqueEvent" element={<AcademiqueEvent />} />
        <Route path="/MeetingEvent" element={<MeetingEventPage />} /> 
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/anniversaire" element={<AnniversairePage />} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/events" element={<EventList />} />
        <Route path="/admin/events/create" element={<EventForm />} />
        <Route path="/admin/events/edit/:id" element={<EventForm />} />
        <Route path="/admin/users" element={<UserList />} />
        <Route path="/admin/reservations" element={<ReservationList />} />
        <Route path="/admin/readyOffers" element={<ReadyOfferList />} />
        <Route path="/admin/readyOffersForm" element={<ReadyOfferForm />} />
        <Route path="/admin/ready-offers/edit/:id" element={<ReadyOfferEdit />} />
        <Route path="/admin/ready-offers/:id/bookings" element={<ReadyOfferBookings />} />
        <Route path="/admin/ready-offer/:id/reviews" element={<ReadyOfferReviews />} />
        <Route path="/admin/ready-offers/:id/details" element={<ReadyOfferDetails />} />
        <Route path="/admin/prestataires" element={<PrestataireList />} />
        <Route path="/admin/prestataires/:id/historique" element={<PrestataireHistorique />} />
        <Route path="/admin/create-service" element={<CreateServiceForm />} />
        <Route path="/admin/services" element={<ServicesListPage />} />
        <Route path="/admin/gestion-service-prestataire" element={<GestionServicePrestataire />} />
        <Route path="/admin/create-category" element={<CreateCategoryForm />} />
        {/* Prestataire */}
        <Route path="/prestataire/dashboard/:prestataireId" element={<PrestataireDashboard />} />
        <Route path="/prestataire/create-service" element={<CreateServiceForm />} />
        <Route path="/prestataire/:prestataireId/my-services" element={<MyServicesPage />} />
        <Route path="/prestataire/services/:serviceId/reservations" element={<ServiceReservations />} />
        <Route path="/prestataire/profile/:id" element={<PrestataireProfile />} />
        {/* User */}
        <Route path="/services/category/:id" element={<ServiceCategoryPage />} />
        <Route path="/service/reservation/:serviceId" element={<ReservationPage />} />
        <Route path="/events/:eventCategorySlug" element={<EventCategoryPage />} />
        <Route path="/offer-details/:id" element={<ReadyOfferDetailsUser />} /> 
        <Route path="/customize-event" element={<CustomizedEventForm />} />
        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
     
      </>
  );
};

export default App;
