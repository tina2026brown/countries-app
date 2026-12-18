import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BrowserRouter lets every component inside App use routing */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
