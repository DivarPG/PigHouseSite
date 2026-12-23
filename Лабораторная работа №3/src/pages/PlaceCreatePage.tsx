import { useState } from "react";
import { useNavigate } from "react-router";
import type { CreatePigPlaceDto } from "../api/pig-place/pig-place.dto.ts";
import { createPlace } from "../api/pig-place/pig-place.requests.ts";
import { PigPlaceForm } from "../components/PigPlaceForm/PigPlaceForm.tsx";
import { Header } from "../components/Header/Header.tsx";
import { Footer } from "../components/Footer/Footer.tsx";
import { paths, routes } from "../utils/Routes.ts";

export const PlaceCreatePage = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (data: CreatePigPlaceDto) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError("");
    try {
      const place = await createPlace(data);
      navigate(paths.place(place.id), { replace: true });
    } catch (error) {
      console.error("Ошибка добавления домика:", error);
      setError("Не удалось добавить домик.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      <main className="container">
        <section className="section pig-page">
          <h1>Добавление домика</h1>
          <PigPlaceForm
            cancelUrl={routes.placesCatalogPage}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            error={error}
          />
        </section>
      </main>
      <Footer />
    </>
  );
};
