import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { usePigs } from "../hooks/usePigs.ts";
import { PigForm } from "../components/PigForm/PigForm.tsx";
import { Header } from "../components/Header/Header.tsx";
import { Footer } from "../components/Footer/Footer.tsx";
import type { CreatePigDto } from "../api/pig/pig.dto.ts";

export const PigEditPage = () => {
  const { id } = useParams<{ id: string }>();
  const { pig, isLoading, error, loadPig, editPig } = usePigs();

  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveError, setSaveError] = useState("");

  const handleSubmit = async (data: CreatePigDto) => {
    if (pig === null || isSubmitting) return;

    setIsSubmitting(true);
    setSaveError("");

    try {
      const updatedPig = await editPig(pig.id, data);
      navigate(`/pigs/${updatedPig.id}`, { replace: true });
    } catch (error) {
      console.error("Ошибка сохранения хрюши:", error);
      setSaveError("Не удалось сохранить изменения.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (id === undefined) return;
    loadPig(id);
  }, [id, loadPig]);

  return (
    <>
      <Header />

      <main className="container">
        <section className="section pig-page">
          <h1>Редактирование хрюши</h1>

          {isLoading ? (
            <p>Загрузка…</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : pig ? (
            <PigForm
              key={pig.id}
              initialValues={pig}
              cancelUrl={`/pigs/${pig.id}`}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              error={saveError}
            />
          ) : (
            <p>Хрюша не найдена.</p>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
};
