import { Route, Routes } from "react-router";
import { LandingPage } from "../pages/LandingPage.tsx";
import { PigCatalogPage } from "../pages/PigCatalogPage.tsx";
import { PigPage } from "../pages/PigPage.tsx";
import { PigEditPage } from "../pages/PigEditPage.tsx";
import { PigCreatePage } from "../pages/PigCreatePage.tsx";
import { PlacesCatalogPage } from "../pages/PlacesCatalogPage.tsx";
import { PlaceCreatePage } from "../pages/PlaceCreatePage.tsx";
import { PlaceEditPage } from "../pages/PlaceEditPage.tsx";
import { Link } from "react-router";
import { routes } from "../utils/Routes";

export const useRoutes = () => {
  return (
    <Routes>
      <Route path={routes.landingPage} element={<LandingPage />} />
      <Route path={routes.placesCatalogPage} element={<PlacesCatalogPage />} />
      <Route path={routes.placeCreatePage} element={<PlaceCreatePage />} />
      <Route path={routes.placeEditPage} element={<PlaceEditPage />} />
      <Route path={routes.pigsCatalogPage} element={<PigCatalogPage />} />
      <Route path={routes.pigPage} element={<PigPage />} />
      <Route path={routes.pigEditPage} element={<PigEditPage />} />
      <Route path={routes.pigCreatePage} element={<PigCreatePage />} />
      <Route path="/pigs" element={<PlacesCatalogPage />} />
      <Route
        path="*"
        element={
          <main className="container">
            <section className="section">
              <h1>Страница не найдена</h1>
              <Link to={routes.placesCatalogPage}>Перейти к домикам</Link>
            </section>
          </main>
        }
      />
    </Routes>
  );
};
