import "./Swiper.css";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
const facts = [
  ["Умницы", "Хрюши быстро учат команды и узнают своё имя."],
  [
    "Грязевые ванны",
    "Свиньи почти не потеют, поэтому в жару охлаждаются в воде и грязи.",
  ],
  ["Долгая дружба", "Мини-пиги живут 12–20 лет."],
];

export function Swiper() {
  const [index, setIndex] = useState(0);
  return (
    <div className="carousel">
      <button
        className="carousel-btn prev"
        aria-label="Предыдущий слайд"
        onClick={() => setIndex((index + facts.length - 1) % facts.length)}
      >
        <ChevronLeft />
      </button>
      <div className="carousel-slide" aria-live="polite">
        <div className="slide-text">
          <strong>{facts[index][0]}</strong>
          <span>{facts[index][1]}</span>
        </div>
      </div>
      <button
        className="carousel-btn next"
        aria-label="Следующий слайд"
        onClick={() => setIndex((index + 1) % facts.length)}
      >
        <ChevronRight />
      </button>
      <div className="carousel-pagination">
        {facts.map(([name], i) => (
          <button
            className={i === index ? "pagination-dot active" : "pagination-dot"}
            key={name}
            aria-label={"Слайд " + (i + 1)}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
