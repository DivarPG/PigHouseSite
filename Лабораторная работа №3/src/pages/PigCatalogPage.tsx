import "../components/Buttons/Buttons.css";
import "./PigCatalogPage.css";
import { PigCard } from "../components/PigCard/PigCard";
import { Header } from "../components/Header/Header.tsx";
import { usePigs } from "../hooks/usePigs.ts";
import { useEffect } from "react";
import { Footer } from "../components/Footer/Footer.tsx";
import { routes } from "../utils/Routes.ts";
import { Link } from "react-router";

export const PigCatalogPage = () => {
  const { pigs, isLoading, error, loadPigs } = usePigs();

  useEffect(() => {
    loadPigs();
  }, [loadPigs]);

  return (
    <>
      <Header />
      <main className="container">
        <section className="section" aria-labelledby="pigs-title">
          <h1 id="pigs-title">Наши хрюши</h1>
          <div className="catalog-actions">
            <Link className="btn" to={routes.pigCreatePage}>
              Добавить хрюшу
            </Link>
          </div>
          {isLoading ? (
            <p>Загрузка…</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : (
            <div className="grid">
              {pigs.map((pig) => (
                <PigCard key={pig.id} pig={pig} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
};
