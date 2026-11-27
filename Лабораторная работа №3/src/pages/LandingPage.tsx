import { Accordion } from "../components/Accordion/Accordion.tsx";
import { Swiper } from "../components/Swiper/Swiper.tsx";
import { Header } from "../components/Header/Header.tsx";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { Hero } from "../components/Hero/Hero.tsx";
import { Footer } from "../components/Footer/Footer.tsx";

export const LandingPage = () => {
  const faqRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollToFaq) {
      faqRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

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

      <Footer />
    </>
  );
};
