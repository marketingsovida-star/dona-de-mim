import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import "./design.css";

import "./ritual-layout.css";
import "./dona.css";
import "./banner.css";
import "./products.css";
import { basePath } from "./paths";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter basename={basePath || "/"}>
      <App />
    </BrowserRouter>
  </StrictMode>
);
const requestedPage =
  location.pathname.slice(basePath.length).replace(/\/$/, "") || "/";
if (root.hasChildNodes() && root.dataset.page === requestedPage)
  hydrateRoot(root, app);
else createRoot(root).render(app);
