import React from "react";
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./pages/App";
import "./styles.css";
import "./micro.css";
import "./effects.css";
import "./showcase.css";
import "./missions.css";
import "./keyboard.css";
import "./formation.css";
import "./notes.css";
import "./overview.css";
import "./guard.css";
import "./me.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
    <Analytics />
  </React.StrictMode>,
);
