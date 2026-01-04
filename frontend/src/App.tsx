import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import AuthLayout from "./components/AuthLayout";
import Landing from "./pages/Landing";
import Rescue from "./pages/Rescue";
import Oceanography from "./pages/Oceanography";
import Fisheries from "./pages/Fisheries";
import Biodiversity from "./pages/Biodiversity";
import Research from "./pages/Research";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Auth routes without navigation */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Main app routes with navigation */}
          <Route path="/home" element={<Layout><Landing /></Layout>} />
          <Route path="/rescue" element={<Layout><Rescue /></Layout>} />
          <Route path="/oceanography" element={<Layout><Oceanography /></Layout>} />
          <Route path="/fisheries" element={<Layout><Fisheries /></Layout>} />
          <Route path="/biodiversity" element={<Layout><Biodiversity /></Layout>} />
          <Route path="/research" element={<Layout><Research /></Layout>} />
          <Route path="*" element={<Layout><NotFound /></Layout>} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
