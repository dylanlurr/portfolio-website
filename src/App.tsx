import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { ProjectDetail } from "./pages/ProjectDetail";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/project/:projectId" element={<ProjectDetail />} />
    </Routes>
  );
};

export default App;
