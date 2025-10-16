import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { NewLayout } from "@/components/NewLayout";
import { ContactGlowProvider } from "@/contexts/ContactGlowContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    element: <NewLayout />,
    children: [
      {
        path: "/",
        element: <Index />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
], {
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ContactGlowProvider>
        <Toaster />
        <Sonner />
        <RouterProvider router={router} />
      </ContactGlowProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
