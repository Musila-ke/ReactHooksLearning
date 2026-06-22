// Entry point — mounts the React app into the DOM.
// StrictMode is a dev-only wrapper that double-invokes effects
// to help surface bugs (no effect in production builds).

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
