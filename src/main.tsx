import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Menu from "@src/component/common/menu.tsx";
import { AppRouting } from "@src/app/routes";
import { BrowserRouter } from "react-router-dom";
import "@src/themes.ts";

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
