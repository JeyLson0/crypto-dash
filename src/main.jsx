import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router"; // React-router BrowserRouter component
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Wrap <App/> */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
