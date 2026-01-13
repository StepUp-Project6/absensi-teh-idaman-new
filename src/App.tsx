import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import ListOutlet from "./pages/ListOutlet";
import DetailOutlet from "./pages/DetailOutlet";
import EditOutlet from "./pages/EditOutlet";
import EditEmployee from "./pages/EditEmployee";
import EditShift from "./pages/EditShift";
import AddOutlet from "./pages/AddOutlet";
import DataAbsensi from "./pages/DataAbsensi";
import EditAbsensi from "./pages/EditAbsensi";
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
          <Route path="/login" element={<Login />} />
          <Route path="/outlets" element={<ListOutlet />} />
          <Route path="/outlets/:id" element={<DetailOutlet />} />
          <Route path="/outlets/:id/edit" element={<EditOutlet />} />
          <Route path="/outlets/:id/employees/:employeeId/edit" element={<EditEmployee />} />
          <Route path="/outlets/:id/shifts/:shiftId/edit" element={<EditShift />} />
          <Route path="/outlets/add" element={<AddOutlet />} />
          <Route path="/absensi" element={<DataAbsensi />} />
          <Route path="/absensi/:id/edit" element={<EditAbsensi />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
