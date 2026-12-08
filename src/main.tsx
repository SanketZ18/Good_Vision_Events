import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "motion/react";
import "./i18n";
import "./styles/global.css";
import App, { dismissAppPreloader } from "./App";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element '#root' was not found in index.html.");
}

// Failsafe guarantee so initial preloader never lingers if a lazy chunk stalls.
window.setTimeout(() => dismissAppPreloader(true), 4500);

createRoot(rootElement).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
);
