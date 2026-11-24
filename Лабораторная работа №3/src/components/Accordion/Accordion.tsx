import { AccordionItem } from "./AccordionItem.tsx";
import "./Accordion.css";

export const Accordion = () => {
  return (
    <div className="accordion">
      <AccordionItem
        question={"Правда, что мини-пиги не вырастают?"}
        answer={
          "Нет, «карманных» свиней не существует. Мини-пиги растут до 3–4 лет и обычно весят 30–70 кг."
        }
      />

      <AccordionItem
        question={"Чем кормить хрюшу?"}
        answer={
          "Специальным кормом для мини-пигов, овощами и зеленью. Сладкое и еду со стола лучше исключить."
        }
      />

      <AccordionItem
        question={"Правда, что мини-пиги не вырастают?"}
        answer={
          "Чаще всего да, но знакомить их нужно постепенно и на нейтральной территории."
        }
      />
    </div>
  );
};
