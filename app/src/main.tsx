import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./variables.css";
import "./index.css";

import App from "./App.tsx";
import { ConnectionProvider } from "./providers/ConnectionProvider.tsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import OverviewPage from "./components/pages/OverviewPage.tsx";
import Jobs from "./components/menuItems/Jobs.tsx";
import { ServerList } from "./components/widgets/ServerList.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConnectionProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<App />}>
            <Route index element={<OverviewPage />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/servers" element={<ServerList />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConnectionProvider>
  </StrictMode>,
);
