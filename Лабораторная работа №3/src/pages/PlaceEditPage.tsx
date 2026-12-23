import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { CreatePigPlaceDto } from "../api/pig-place/pig-place.dto.ts";
import { updatePlace } from "../api/pig-place/pig-place.requests.ts";
import { usePlaces } from "../hooks/usePlaces.ts";
import { PigPlaceForm } from "../components/PigPlaceForm/PigPlaceForm.tsx";
import { Header } from "../components/Header/Header.tsx";
import { Footer } from "../components/Footer/Footer.tsx";
import { paths } from "../utils/Routes.ts";

export const PlaceEditPage = () => {
  const { placeId } = useParams<{ placeId: string }>();
  const { place, isLoading, error, loadPlace } = usePlaces();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    if (placeId !== undefined) void loadPlace(placeId);
  }, [placeId, loadPlace]);

  const handleSubmit = async (data: CreatePigPlaceDto) => {
    if (!place || isSubmitting) return;
    setIsSubmitting(true);
    setSaveError("");
    try {
      const updatedPlace = await updatePlace(place.id, data);
      navigate(paths.place(updatedPlace.id), { replace: true });
    } catch (error) {
      console.error("Ошибка сохранения домика:", error);
      setSaveError("Не удалось сохранить домик.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      <main className="container">
        <section className="section pig-page">
          <h1>Редактирование домика</h1>
          {isLoading ? (
            <p>Загрузка…</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : place ? (
            <PigPlaceForm
              key={place.id}
              initialValues={place}
              cancelUrl={paths.place(place.id)}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              error={saveError}
            />
          ) : (
            <p>Домик не найден.</p>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
};
