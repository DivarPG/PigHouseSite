import { useState } from "react";
import { useNavigate } from "react-router";
import type { CreatePigDto } from "../api/pig/pig.dto.ts";
import { usePigs } from "../hooks/usePigs.ts";
import { PigForm } from "../components/PigForm/PigForm.tsx";
import { Header } from "../components/Header/Header.tsx";
import { Footer } from "../components/Footer/Footer.tsx";

export const PigCreatePage = () => {
  const navigate = useNavigate();
  const { addPig } = usePigs();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (data: CreatePigDto) => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const pig = await addPig(data);
      navigate(`/pigs/${pig.id}`, { replace: true });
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

          <PigForm
            cancelUrl="/pigs"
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
