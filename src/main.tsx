import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { keepAppUpdated } from "@/services/appUpdate";
import { listenForInstallPrompt } from "@/services/installPrompt";
import "@/styles/fonts";
import "@/styles/global.scss";
import "@/styles/themes.scss";

listenForInstallPrompt();
keepAppUpdated();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
