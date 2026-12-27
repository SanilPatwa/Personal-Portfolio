import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Self-hosted fonts (no Google Fonts request = faster first paint)
import "@fontsource-variable/anybody/wdth.css";
import "@fontsource-variable/atkinson-hyperlegible-next/wght.css";
import "lenis/dist/lenis.css";
import "./index.css";

import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
