import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import BookingPage from "./pages/BookingPage.tsx";
import ServicesPage from "./pages/ServicesPage.tsx";
import TransfersPage from "./pages/TransfersPage.tsx";
import TourismPage from "./pages/TourismPage.tsx";
import SafarisPage from "./pages/SafarisPage.tsx";
import ResortsPage from "./pages/ResortsPage.tsx";
import ContactPage from "./pages/ContactPage.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import ClientDashboardPage from "./pages/ClientDashboardPage.tsx";
import StaffDashboardPage from "./pages/StaffDashboardPage.tsx";
import AdminDashboardPage from "./pages/AdminDashboardPage.tsx";
import NotFound from "./pages/NotFound.tsx";
import ProtectedRoute from "@/components/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/inicio" element={<Index />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/transfers" element={<TransfersPage />} />
          <Route path="/tourism" element={<TourismPage />} />
          <Route path="/safaris" element={<SafarisPage />} />
          <Route path="/resorts" element={<ResortsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/client"
            element={
              <ProtectedRoute allowedRoles={["client", "staff", "admin"]}>
                <ClientDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/staff"
            element={
              <ProtectedRoute allowedRoles={["staff", "admin"]}>
                <StaffDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;