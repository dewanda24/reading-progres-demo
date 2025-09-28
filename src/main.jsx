import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // ⬅️ ini WAJIB supaya Tailwind jalan di semua page

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
