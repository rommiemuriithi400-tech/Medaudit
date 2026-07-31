import React from "react";
import ReactDOM from "react-dom/client";
import AppRoutes from "./routes/AppRoutes";
import { Toaster } from "react-hot-toast";

import "./index.css";
import App from "./App";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>

    <App />
    <Toaster
      position="top-right"
      reverseOrder={false}
    />
  </React.StrictMode>
);