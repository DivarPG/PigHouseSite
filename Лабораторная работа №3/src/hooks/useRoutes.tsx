import { Route, Routes } from "react-router";
import { LandingPage } from "../pages/LandingPage.tsx";
import { PigCatalogPage } from "../pages/PigCatalogPage.tsx";
import { PigPage } from "../pages/PigPage.tsx";
import { routes } from "../utils/Routes";

export const useRoutes = () => {
  return (
    <Routes>
      <Route path={routes.landingPage} element={<LandingPage />} />
      <Route path={routes.pigsCatalogPage} element={<PigCatalogPage />} />
      <Route path={routes.pigPage} element={<PigPage />} />
    </Routes>
  );
};
