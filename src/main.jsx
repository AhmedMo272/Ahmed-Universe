import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "./styles/global.css";
import App from "./App.jsx";
import { UniverseProvider } from "./context/UniverseContext";

createRoot(document.getElementById("root")).render(
  <HashRouter>
    <UniverseProvider>
      <App />
    </UniverseProvider>
  </HashRouter>,
);
