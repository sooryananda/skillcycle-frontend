import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Marketplace from "./pages/Marketplace";
import CreateListing from "./pages/CreateListing";
import ListingDetail from "./pages/ListingDetail";
import MyListings from "./pages/MyListings";
import RepairMarketplace from "./pages/RepairMarketplace";
import CreateRepairListing from "./pages/CreateRepairListing";
import SkillMarketplace from "./pages/SkillMarketplace";
import CreateSkillListing from "./pages/CreateSkillListing";
import Discover from "./pages/Discover";
import MarketSlots from "./pages/MarketSlots";
import BookSlot from "./pages/BookSlot";
import Profile from "./pages/Profile";
import CustomOrder from "./pages/CustomOrder";
import MyOrders from "./pages/MyOrders";
import Navbar from "./components/Navbar";
import NotFound from "./pages/NotFound";
import SkillAssessment from "./assessment/App";
import Chatbot from "./components/Chatbot";

function ProtectedRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/listings/create" element={<ProtectedRoute><CreateListing /></ProtectedRoute>} />
          <Route path="/listings/:id" element={<ListingDetail />} />
          <Route path="/my-listings" element={<ProtectedRoute><MyListings /></ProtectedRoute>} />
          <Route path="/repair" element={<RepairMarketplace />} />
          <Route path="/repair/create" element={<ProtectedRoute><CreateRepairListing /></ProtectedRoute>} />
          <Route path="/skills" element={<SkillMarketplace />} />
          <Route path="/skills/create" element={<ProtectedRoute><CreateSkillListing /></ProtectedRoute>} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/slots" element={<MarketSlots />} />
          <Route path="/slots/book" element={<ProtectedRoute><BookSlot /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/orders/new" element={<ProtectedRoute><CustomOrder /></ProtectedRoute>} />
          <Route path="/my-orders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
          <Route path="/skill-assessment" element={<ProtectedRoute><SkillAssessment /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Chatbot />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;