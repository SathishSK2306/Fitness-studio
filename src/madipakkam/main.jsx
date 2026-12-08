import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { initBranchTransitions, hideBoot } from "../shared/branchTransition";
import { initAnalytics } from "../shared/analytics";
import "../shared/transition.css";
import "./madipakkam.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

initBranchTransitions();
initAnalytics("madipakkam");
hideBoot();
