import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { useState } from "react";
import SemanticSearch from "./pages/SemanticSearch";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import MyRepairListings from "./pages/MyRepairListings";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Marketplace from "./pages/Marketplace";
import CreateListing from "./pages/CreateListing";
import MyListings from "./pages/MyListings";
import ListingDetail from "./pages/ListingDetail";
import RepairMarketplace from "./pages/RepairMarketplace";
import CreateRepairListing from "./pages/CreateRepairListing";
import SkillMarketplace from "./pages/SkillMarketplace";
import CreateSkillListing from "./pages/CreateSkillListing";
import MarketSlots from "./pages/MarketSlots";
import BookSlot from "./pages/BookSlot";
import Profile from "./pages/Profile";
import CustomOrder from "./pages/CustomOrder";
import MyOrders from "./pages/MyOrders";
import Discover from "./pages/Discover";
import NotFound from "./pages/NotFound";
import Chatbot from "./components/Chatbot";   
import MarketIntelligence from "./pages/MarketIntelligence";

function ProtectedRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
}

// Pages where sidebar should NOT appear
const noSidebarRoutes = ["/", "/login", "/register"];

function Layout() {
  const { user } = useAuth();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const showSidebar =
    user && !noSidebarRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar
        onMenuToggle={() => setMenuOpen((prev) => !prev)}
        menuOpen={menuOpen}
      />
      <div className="flex flex-1">
        {showSidebar && (
          <Sidebar
            mobileOpen={menuOpen}
            onClose={() => setMenuOpen(false)}
          />
        )}
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/marketplace" element={<ProtectedRoute><Marketplace /></ProtectedRoute>} />
            <Route path="/listings/create" element={<ProtectedRoute><CreateListing /></ProtectedRoute>} />
            <Route path="/listings/:id" element={<ProtectedRoute><ListingDetail /></ProtectedRoute>} />
            <Route path="/my-listings" element={<ProtectedRoute><MyListings /></ProtectedRoute>} />
            <Route path="/repair" element={<ProtectedRoute><RepairMarketplace /></ProtectedRoute>} />
            <Route path="/repair/create" element={<ProtectedRoute><CreateRepairListing /></ProtectedRoute>} />
            <Route path="/skills" element={<ProtectedRoute><SkillMarketplace /></ProtectedRoute>} />
            <Route path="/skills/create" element={<ProtectedRoute><CreateSkillListing /></ProtectedRoute>} />
            <Route path="/slots" element={<ProtectedRoute><MarketSlots /></ProtectedRoute>} />
            <Route path="/slots/book" element={<ProtectedRoute><BookSlot /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/orders/new" element={<ProtectedRoute><CustomOrder /></ProtectedRoute>} />
            <Route path="/my-orders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
            <Route path="/discover" element={<ProtectedRoute><Discover /></ProtectedRoute>} />
            <Route path="/help" element={<ProtectedRoute><NotFound /></ProtectedRoute>} />
            <Route path="/demand" element={<ProtectedRoute><MarketIntelligence /></ProtectedRoute>} />
            <Route path="/my-repair-listings" element={<ProtectedRoute><MyRepairListings /></ProtectedRoute>} />
            <Route path="/search" element={<ProtectedRoute><SemanticSearch /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
      {user && <Chatbot />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;