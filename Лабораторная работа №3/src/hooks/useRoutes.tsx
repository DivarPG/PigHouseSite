import { Route, Routes } from "react-router";
import { LandingPage } from "../pages/LandingPage.tsx";
import { PigCatalogPage } from "../pages/PigCatalogPage.tsx";
import { PigPage } from "../pages/PigPage.tsx";
import { routes } from "../utils/Routes";
import { PigEditPage } from "../pages/PigEditPage.tsx";
import { PigCreatePage } from "../pages/PigCreatePage.tsx";


export const useRoutes = () => {
  return (
    <Routes>
      <Route path={routes.landingPage} element={<LandingPage />} />
      <Route path={routes.pigsCatalogPage} element={<PigCatalogPage />} />
      <Route path={routes.pigPage} element={<PigPage />} />
      <Route path={routes.pigEditPage} element={<PigEditPage />} />
      <Route path={routes.pigCreatePage} element={<PigCreatePage />} />
    </Routes>
  );
};
