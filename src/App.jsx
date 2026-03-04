import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardPage from './pages/DashboardPage';
import ServiceRequestsPage from './pages/ServiceRequestsPage';
import ServiceRequestDetailPage from './pages/ServiceRequestDetailPage';
import GuestManagementPage from './pages/GuestManagementPage';
import AddEditGuestPage from './pages/AddEditGuestPage';
import LoginPage from './pages/LoginPage';
import SLADashboardPage from './pages/SLADashboardPage';
import FacilitiesPage from './pages/FacilitiesPage';
import AddEditFacilityPage from './pages/AddEditFacilityPage';
import RestaurantsPage from './pages/RestaurantsPage';
import AddEditRestaurantPage from './pages/AddEditRestaurantPage';
import EventsPage from './pages/EventsPage';
import AddEditEventPage from './pages/AddEditEventPage';
import OffersPage from './pages/OffersPage';
import AddEditOfferPage from './pages/AddEditOfferPage';
import PromoCodesPage from './pages/PromoCodesPage';
import AddEditPromoCodePage from './pages/AddEditPromoCodePage';
import NotificationsPage from './pages/NotificationsPage';
import AddEditNotificationPage from './pages/AddEditNotificationPage';
import QuestionnairePage from './pages/QuestionnairePage';
import AdminManagementPage from './pages/AdminManagementPage';
import AddEditAdminPage from './pages/AddEditAdminPage';
import ProfilePage from './pages/ProfilePage';

// Placeholder Components for Future Implementation
const Settings = () => <h1>System Settings</h1>;

function App() {
  // Real auth: reads from localStorage
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/service-requests" element={<ServiceRequestsPage />} />
        <Route path="/service-requests/:id" element={<ServiceRequestDetailPage />} />
        <Route path="/guests" element={<GuestManagementPage />} />
        <Route path="/guests/add" element={<AddEditGuestPage />} />
        <Route path="/guests/edit/:id" element={<AddEditGuestPage />} />
        <Route path="/sla-dashboard" element={<SLADashboardPage />} />

        {/* Sidebar Linked Routes */}
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/facilities/add" element={<AddEditFacilityPage />} />
        <Route path="/facilities/edit/:id" element={<AddEditFacilityPage />} />
        <Route path="/restaurants" element={<RestaurantsPage />} />
        <Route path="/restaurants/add" element={<AddEditRestaurantPage />} />
        <Route path="/restaurants/edit/:id" element={<AddEditRestaurantPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/add" element={<AddEditEventPage />} />
        <Route path="/events/edit/:id" element={<AddEditEventPage />} />
        <Route path="/offers" element={<OffersPage />} />
        <Route path="/offers/add" element={<AddEditOfferPage />} />
        <Route path="/offers/edit/:id" element={<AddEditOfferPage />} />
        <Route path="/promo-codes" element={<PromoCodesPage />} />
        <Route path="/promo-codes/add" element={<AddEditPromoCodePage />} />
        <Route path="/promo-codes/edit/:id" element={<AddEditPromoCodePage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/notifications/send" element={<AddEditNotificationPage />} />
        <Route path="/questionnaire" element={<QuestionnairePage />} />
        <Route path="/admins" element={<AdminManagementPage />} />
        <Route path="/admins/add" element={<AddEditAdminPage />} />
        <Route path="/admins/edit/:id" element={<AddEditAdminPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<Settings />} />

        {/* Catch-all redirect to Dashboard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DashboardLayout>
  );
}

export default App;
