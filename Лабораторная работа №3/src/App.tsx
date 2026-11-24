import { ThemeToggle } from "./components/ThemeToggle/ThemeToggle.tsx";
import { SwiperItem } from "./components/Swiper/SwiperItem.tsx";
import "./components/Swiper/Swiper.css";
import { Accordion } from "./components/Accordion/Accordion.tsx";

export default function App() {
  return <><ThemeToggle /><main className="container"><h1>Хрюшин дом</h1><section className="section"><h2>Интересно знать</h2><SwiperItem title="Умницы" text="Хрюши быстро учат команды и узнают своё имя." /></section><section className="section"><h2>Частые вопросы</h2><Accordion /></section></main></>;
}
