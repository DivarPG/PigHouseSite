import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { CreatePigDto } from "../api/pig/pig.dto.ts";
import { usePigs } from "../hooks/usePigs.ts";
import { PigForm } from "../components/PigForm/PigForm.tsx";
import { Header } from "../components/Header/Header.tsx";
import { Footer } from "../components/Footer/Footer.tsx";
import { paths } from "../utils/Routes.ts";

export const PigCreatePage = () => {
  const navigate = useNavigate();
  const { placeId } = useParams<{ placeId: string }>();
  const { addPig } = usePigs();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (data: CreatePigDto) => {
    if (placeId === undefined || isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const pig = await addPig(placeId, data);
      navigate(paths.pig(placeId, pig.id), { replace: true });
    } catch (error) {
      console.error("Ошибка добавления хрюши:", error);
      setError("Не удалось добавить хрюшу.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header />

      <main className="container">
        <section className="section pig-page">
          <h1>Добавление хрюши</h1>

          {placeId ? (
            <PigForm
              key={placeId}
              cancelUrl={paths.place(placeId)}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              error={error}
            />
          ) : (
            <p>Домик не указан.</p>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
};
