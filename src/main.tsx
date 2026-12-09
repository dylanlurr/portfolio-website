import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "lenis/dist/lenis.css";
import "./index.css";

let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
try {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') theme = saved;
} catch { /* Fall back to the system theme when storage is blocked. */ }
document.documentElement.dataset.theme = theme;

const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
if (navigation?.type === "reload") {
  window.history.replaceState(window.history.state, "", "/");
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
