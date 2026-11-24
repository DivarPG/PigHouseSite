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
        <SwiperPagination
          pageCount={facts.length}
          activeIndex={activeIndex}
          onPageChange={setActiveIndex}
        />
      </div>
    </>
  );
};
