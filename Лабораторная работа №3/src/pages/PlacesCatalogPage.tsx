import "../components/Buttons/Buttons.css";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getPlaces } from "../api/pig-place/pig-place.requests.ts";
import type { PigPlaceDto } from "../api/pig-place/pig-place.dto.ts";
import { Header } from "../components/Header/Header.tsx";
import { Footer } from "../components/Footer/Footer.tsx";
import { routes } from "../utils/Routes.ts";
import { PigPlace } from "../components/PigPlace/PigPlace.tsx";

export const PlacesCatalogPage = () => {
  const [places, setPlaces] = useState<PigPlaceDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const loadPlaces = async () => {
      try {
        const data = await getPlaces();

        if (isActive) {
          setPlaces(data);
        }
      } catch (error) {
        console.error("Ошибка загрузки домиков:", error);

        if (isActive) {
          setError("Не удалось загрузить домики.");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadPlaces();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <>
      <Header />

      <main className="container">
        <section className="section">
          <h1>Домики хрюш</h1>
          <div className="catalog-actions">
            <Link className="btn" to={routes.placeCreatePage}>
              Добавить домик
            </Link>
          </div>

          {isLoading ? (
            <p>Загрузка…</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : places.length === 0 ? (
            <p>Домиков пока нет.</p>
          ) : (
            <div className="grid">
              {places.map((place) => (
                <PigPlace key={place.id} place={place} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
};
