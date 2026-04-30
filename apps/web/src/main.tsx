import React from "react";
import ReactDOM from "react-dom/client";
import { AppRouter } from "@/app/router";
import { registerServiceWorker } from "@/lib/offline/registerServiceWorker";
import "@/styles/index.css";

registerServiceWorker();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>,
);
