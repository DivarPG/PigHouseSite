import "./Accordion.css";
import { ChevronDown } from "lucide-react";
const questions = [
  [
    "Правда, что мини-пиги не вырастают?",
    "Нет, «карманных» свиней не существует. Мини-пиги растут до 3–4 лет и обычно весят 30–70 кг.",
  ],
  [
    "Чем кормить хрюшу?",
    "Специальным кормом для мини-пигов, овощами и зеленью. Сладкое и еду со стола лучше исключить.",
  ],
  [
    "Уживаются ли хрюши с другими питомцами?",
    "Чаще всего да, но знакомить их нужно постепенно и на нейтральной территории.",
  ],
];

export function Accordion() {
  return (
    <div className="accordion">
      {questions.map(([q, a]) => (
        <details className="accordion-item" key={q}>
          <summary className="accordion-header">
            {q}
            <ChevronDown className="accordion-icon" />
          </summary>
          <p className="accordion-content">{a}</p>
        </details>
      ))}
    </div>
  );
}
