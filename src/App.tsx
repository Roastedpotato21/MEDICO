import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Index from "./pages/Index";
import AdminDashboard from "./pages/AdminDashboard";
import Tracking from "./pages/Tracking";
import FirstAid from "./pages/FirstAid";
import Hospitals from "./pages/Hospitals";
import DriverPanel from "./pages/DriverPanel";
import Volunteers from "./pages/Volunteers";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/first-aid" element={<FirstAid />} />
          <Route path="/hospitals" element={<Hospitals />} />
          <Route path="/driver" element={<DriverPanel />} />
          <Route path="/volunteers" element={<Volunteers />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
