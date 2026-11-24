import { ThemeToggle } from "./components/ThemeToggle/ThemeToggle.tsx";
import { Swiper } from "./components/Swiper/Swiper.tsx";
import { Accordion } from "./components/Accordion/Accordion.tsx";

export default function App() {
  return <><ThemeToggle /><main className="container"><h1>Хрюшин дом</h1><section className="section"><h2>Интересно знать</h2><Swiper /></section><section className="section"><h2>Частые вопросы</h2><Accordion /></section></main></>;
}
