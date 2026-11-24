import { Accordion } from "../components/Accordion/Accordion.tsx";
import { Swiper } from "../components/Swiper/Swiper.tsx";
import { Header } from "../components/Header/Header.tsx";
import { useRef } from "react";
import { Hero } from "../components/Hero/Hero.tsx";

export const LandingPage = () => {
  const faqRef = useRef<HTMLElement>(null);

  return (
    <>
      <Header
        onQuestionsClick={() =>
          faqRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />

      <main className="container">
        <Hero />

        <section className="section" aria-labelledby="facts-title">
          <h2 id="facts-title">Интересно знать</h2>
          <Swiper />
        </section>

        <section className="section" aria-labelledby="faq-title" ref={faqRef}>
          <h2 id="faq-title">Частые вопросы</h2>
          <Accordion />
        </section>
      </main>
    </>
  );
};
