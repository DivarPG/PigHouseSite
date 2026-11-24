import { AccordionItem } from "./components/Accordion/AccordionItem.tsx";
import "./components/Accordion/Accordion.css";

export default function App() {
  return <><main className="container"><h1>Хрюшин дом</h1><section className="section"><h2>Частые вопросы</h2><AccordionItem question="Правда, что мини-пиги не вырастают?" answer="Нет, мини-пиги растут до 3–4 лет и обычно весят 30–70 кг." /></section></main></>;
}
