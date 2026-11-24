import { Hero } from "./components/Hero/Hero.tsx";
import { ThemeToggle } from "./components/ThemeToggle/ThemeToggle.tsx";
import { Swiper } from "./components/Swiper/Swiper.tsx";
import { Accordion } from "./components/Accordion/Accordion.tsx";

export default function App() {
  return <><ThemeToggle /><main className="container"><Hero /><section className="section"><h2>Интересно знать</h2><Swiper /></section><section className="section"><h2>Частые вопросы</h2><Accordion /></section></main></>;
}
