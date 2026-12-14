import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./variables.css";
import "./index.css";

import App from "./App.tsx";
import { ConnectionProvider } from "./providers/ConnectionProvider.tsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import OverviewPage from "./components/pages/OverviewPage.tsx";
import { ServerList } from "./components/widgets/ServerList.tsx";
import JobsList from "./components/widgets/Jobs.tsx";
import { ActivityLog } from "./components/widgets/ActivityLog.tsx";
import { NotificationProvider } from "./providers/NotificationProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConnectionProvider>
      <NotificationProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<App />}>
              <Route index element={<OverviewPage />} />
              <Route path="/jobs" element={<JobsList />} />
              <Route path="/servers" element={<ServerList />} />
              <Route path="/activities" element={<ActivityLog />} />
              <Route path="*" element={<OverviewPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </NotificationProvider>
    </ConnectionProvider>
  </StrictMode>,
);
