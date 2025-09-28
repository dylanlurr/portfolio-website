import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NewLayout } from "@/components/NewLayout";
import { ContactGlowProvider } from "@/contexts/ContactGlowContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ContactGlowProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <NewLayout>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </NewLayout>
        </BrowserRouter>
      </ContactGlowProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
