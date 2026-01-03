
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import BackgroundVerification from "./pages/services/BackgroundVerification";
import CorporateInvestigation from "./pages/services/CorporateInvestigation";
import EmployeeVerification from "./pages/services/EmployeeVerification";
import InsuranceClaimValidation from "./pages/services/InsuranceClaimValidation";
import HealthClaimInvestigation from "./pages/services/HealthClaimInvestigation";
import SurveillanceServices from "./pages/services/SurveillanceServices";
import CyberCrime from "./pages/services/CyberCrime";
import RiskCompliance from "./pages/services/RiskCompliance";
import PersonalInvestigation from "./pages/services/PersonalInvestigation";
import Clients from "./pages/Clients";
import Blog from "./pages/Blog";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/background-verification" element={<BackgroundVerification />} />
          <Route path="/services/corporate-investigation" element={<CorporateInvestigation />} />
          <Route path="/services/employee-verification" element={<EmployeeVerification />} />
          <Route path="/services/insurance-claim-validation" element={<InsuranceClaimValidation />} />
          <Route path="/services/HealthClaimInvestigation" element={<HealthClaimInvestigation />} />
          <Route path="/services/surveillance-services" element={<SurveillanceServices />} />
          <Route path="/services/cyber-crime" element={<CyberCrime />} />
          <Route path="/services/risk-compliance" element={<RiskCompliance />} />
          <Route path="/services/personal-investigation" element={<PersonalInvestigation />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
