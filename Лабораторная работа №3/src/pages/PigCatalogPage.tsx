import { useEffect, useState } from "react";
import type { PigDto } from "../api/pig/pig.dto";
import { fetchPigs } from "../api/pig/pig.requests";
import { PigCard } from "../components/PigCard/PigCard";
import { Header } from "../components/Header/Header.tsx";

export const PigCatalogPage = () => {
  const [pigs, setPigs] = useState<PigDto[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    fetchPigs()
      .then((data) => {
        if (!ignore) setPigs(data);
      })
      .catch(() => {
        if (!ignore) setError("Не удалось загрузить каталог.");
      });

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <>
      <Header />
      <main className="container">
        <section className="section" aria-labelledby="pigs-title">
          <h1 id="pigs-title">Наши хрюши</h1>

          {error ? (
            <p role="alert">{error}</p>
          ) : pigs === null ? (
            <p>Загрузка…</p>
          ) : (
            <div className="grid">
              {pigs.map((pig) => <PigCard key={pig.id} pig={pig} />)}
            </div>
          )}
        </section>
      </main>
    </>
  );
};
