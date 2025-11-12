import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import StudentContextProvider from "./contexts/StudentContext.jsx";

createRoot(document.getElementById("root")).render(
  <StudentContextProvider>
    <App />
  </StudentContextProvider>
);
