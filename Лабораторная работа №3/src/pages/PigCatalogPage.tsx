import "../components/Buttons/Buttons.css";
import "./PigCatalogPage.css";
import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { PigCard } from "../components/PigCard/PigCard.tsx";
import { Header } from "../components/Header/Header.tsx";
import { Footer } from "../components/Footer/Footer.tsx";
import { usePlaces } from "../hooks/usePlaces.ts";
import { paths } from "../utils/Routes.ts";

export const PigCatalogPage = () => {
  const { placeId } = useParams<{ placeId: string }>();
  const { place, isLoading, error, loadPlace } = usePlaces();
  useEffect(() => {
    if (placeId !== undefined) void loadPlace(placeId);
  }, [placeId, loadPlace]);

  return (
    <>
      <Header />
      <main className="container">
        <section className="section">
          {isLoading ? (
            <p>Загрузка…</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : place ? (
            <>
              <h1>{place.name}</h1>
              <p className="pig-description">{place.description}</p>
              <div className="catalog-actions">
                <Link className="btn" to={paths.pigCreate(place.id)}>
                  Добавить хрюшу
                </Link>
                <Link className="btn" to={paths.placeEdit(place.id)}>
                  Редактировать домик
                </Link>
              </div>
              {place.pigs.length === 0 ? (
                <p>В этом домике пока нет хрюш.</p>
              ) : (
                <div className="grid">
                  {place.pigs.map((pig) => (
                    <PigCard key={pig.id} pig={pig} placeId={place.id} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <p>Домик не найден.</p>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
};
