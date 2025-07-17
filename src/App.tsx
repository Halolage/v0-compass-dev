import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import BusRoutes from "./pages/BusRoutes";
import ConditionMonitoring from "./pages/ConditionMonitoring";
import CJBMonitoring from "./pages/CJBMonitoring";
import CJBMonitoringDashboard from "./pages/CJBMonitoringDashboard";
import InternalDashboard from "./pages/InternalDashboard"; // Import the new dashboard
import NotFound from "./pages/NotFound";
import VelocityDashboard from "./pages/VelocityDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/routes" element={<BusRoutes />} />
          <Route path="/velocity" element={<VelocityDashboard />} />
          <Route path="/condition-monitoring" element={<ConditionMonitoring />} />
          <Route path="/cjb-monitoring" element={<CJBMonitoring />} />
          <Route path="/cjb-dashboard" element={<CJBMonitoringDashboard />} />
          <Route path="/internal-dashboard" element={<InternalDashboard />} /> {/* New route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;