import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { AdminLayout } from "./components/admin/AdminLayout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { ServiceRequest } from "./pages/ServiceRequest";
import { Reviews } from "./pages/Reviews";
import { Vendor } from "./pages/Vendor";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/admin/Dashboard";
import { AdminReviews } from "./pages/admin/AdminReviews";
import { AdminVendors } from "./pages/admin/AdminVendors";
import { AdminServiceRequests } from "./pages/admin/AdminServiceRequests";
import { AdminCallBackRequests } from "./pages/admin/AdminCallBackRequests";
import AdminContactSubmissions from "./pages/admin/AdminContactSubmissions";
import { UserManagement } from "./pages/admin/UserManagement";
import NotFound from "./pages/NotFound";
import Gallery from "./pages/Gallery";
import Plumbing from "./pages/services/Plumbing";
import Electrical from "./pages/services/Electrical";
import ACFilter from "./pages/services/ACFilter";
import GeneralRepair from "./pages/services/GeneralRepair";
import EmergencyRepair from "./pages/services/EmergencyRepair";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public routes with Header and Footer */}
          <Route path="/" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <Home />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/about" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <About />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/contact" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <Contact />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/service" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <ServiceRequest />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/reviews" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <Reviews />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/vendor" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <Vendor />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/gallery" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <Gallery />
              </main>
              <Footer />
            </div>
          } />
          
          {/* Service pages */}
          <Route path="/services/plumbing" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <Plumbing />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/services/electrical" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <Electrical />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/services/ac-filter" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <ACFilter />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/services/general-repair" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <GeneralRepair />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/services/emergency-repair" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <EmergencyRepair />
              </main>
              <Footer />
            </div>
          } />
          
          {/* Login route without Header and Footer */}
          <Route path="/login" element={<Login />} />
          
          {/* Admin routes with AdminLayout sidebar */}
          <Route path="/admin/dashboard" element={<AdminLayout><Dashboard /></AdminLayout>} />
          <Route path="/admin/call-back-requests" element={<AdminLayout><AdminCallBackRequests /></AdminLayout>} />
          <Route path="/admin/reviews" element={<AdminLayout><AdminReviews /></AdminLayout>} />
          <Route path="/admin/vendors" element={<AdminLayout><AdminVendors /></AdminLayout>} />
          <Route path="/admin/service-requests" element={<AdminLayout><AdminServiceRequests /></AdminLayout>} />
          <Route path="/admin/contact-submissions" element={<AdminContactSubmissions />} />
          <Route path="/admin/users" element={<AdminLayout><UserManagement /></AdminLayout>} />
          
          {/* 404 route */}
          <Route path="*" element={
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1 pt-20">
                <NotFound />
              </main>
              <Footer />
            </div>
          } />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
