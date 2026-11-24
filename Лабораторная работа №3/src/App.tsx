import { useRef } from "react";
import { Hero } from "./components/Hero/Hero.tsx";
import { Header } from "./components/Header/Header.tsx";
import { Swiper } from "./components/Swiper/Swiper.tsx";
import { Accordion } from "./components/Accordion/Accordion.tsx";

export default function App() {
  const faqRef = useRef<HTMLElement>(null);
  return <><Header onQuestionsClick={() => faqRef.current?.scrollIntoView({ behavior: "smooth" })} /><main className="container"><Hero /><section className="section"><h2>Интересно знать</h2><Swiper /></section><section className="section" ref={faqRef}><h2>Частые вопросы</h2><Accordion /></section></main></>;
}
