import "./index.css";
import "./styles/layout.css";
import "./styles/cards.css";
import "./styles/buttons.css";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { SessionProvider } from "./context/SessionProvider";
import { App } from "./App";
import "./styles/catalog.css";
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <SessionProvider>
      <App />
    </SessionProvider>
  </BrowserRouter>,
);
