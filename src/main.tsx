import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Menu from "./component/common/menu.tsx";
import AppRouting from "./routes.tsx";
import { BrowserRouter } from "react-router-dom";
import "./themes.ts";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <StrictMode>
      <Menu />
      <div className="container">
        <AppRouting />
      </div>
    </StrictMode>
  </BrowserRouter>
);
