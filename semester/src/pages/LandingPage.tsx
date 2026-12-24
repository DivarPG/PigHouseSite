import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "../components/Hero/Hero";
import { Swiper } from "../components/Swiper/Swiper";
import { Accordion } from "../components/Accordion/Accordion";
export function LandingPage() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash === "#faq")
      document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [location]);
  return (
    <main className="container">
      <Hero />
      <section className="section">
        <h2>Интересно знать</h2>
        <Swiper />
      </section>
      <section id="faq" className="section">
        <h2>Частые вопросы</h2>
        <Accordion />
      </section>
    </main>
  );
}
