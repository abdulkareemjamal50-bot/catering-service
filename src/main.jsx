import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "bootstrap/dist/css/bootstrap.min.css";
import About from "./components/about.jsx";
import "./index.css";
import App from "./App.jsx";
import OffcanvasExample from "./components/Navbar.jsx";
import Homepage from "./pages/homepage.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App/>
  </StrictMode>
);
