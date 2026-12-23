import { useState } from "react";
import { SwiperItem } from "./SwiperItem.tsx";
import { SwiperPagination } from "./SwiperPagination.tsx";
import "./Swiper.css";

export const Swiper = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const facts = [
    {
      title: "Умницы",
      text: "Хрюши быстро учат команды и узнают своё имя.",
    },
    {
      title: "Грязевые ванны",
      text: "Свиньи почти не потеют, поэтому в жару охлаждаются в воде и грязи.",
    },
    {
      title: "Долгая дружба",
      text: "Мини-пиги живут 12–20 лет.",
    },
  ];
  const activeFact = facts[activeIndex];
  return (
    <>
      <div className="carousel">
        <SwiperItem title={activeFact.title} text={activeFact.text} />
        <button
          className="carousel-btn prev material-symbols-outlined"
          type="button"
          aria-label="Предыдущий слайд"
          onClick={() =>
            setActiveIndex((index) => (index - 1 + facts.length) % facts.length)
          }
        >
          chevron_left
        </button>
        <button
          className="carousel-btn next material-symbols-outlined"
          type="button"
          aria-label="Следующий слайд"
          onClick={() => setActiveIndex((index) => (index + 1) % facts.length)}
        >
          chevron_right
        </button>
        <SwiperPagination
          pageCount={facts.length}
          activeIndex={activeIndex}
          onPageChange={setActiveIndex}
        />
      </div>
    </>
  );
};
