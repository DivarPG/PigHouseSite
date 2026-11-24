import { Route, Routes } from "react-router";
import { LandingPage } from "../pages/LandingPage.tsx";
import { routes } from "../utils/Routes";
export const useRoutes = () => (
  <Routes>
    <Route path={routes.landingPage} element={<LandingPage />} />
  </Routes>
);
