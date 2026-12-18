
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ModelGallery from "./pages/ModelGallery";
import PCBGallery from "./pages/PCBGallery";
import PCBDetail from "./pages/PCBDetail";
import { lazy, Suspense } from "react";

// three.js is only needed on the 3D model pages, so load it on demand.
const ModelDetail = lazy(() => import("./pages/ModelDetail"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/3d-models" element={<ModelGallery />} />
          <Route path="/3d-models/:id" element={<Suspense fallback={<div className="min-h-screen" />}><ModelDetail /></Suspense>} />
          <Route path="/pcb-designs" element={<PCBGallery />} />
          <Route path="/pcb-designs/:id" element={<PCBDetail />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
