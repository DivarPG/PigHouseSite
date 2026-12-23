import "./SwiperItem.css";
import type { FC } from "react";

interface SwiperItemProps {
  title: string;
  text: string;
}

export const SwiperItem: FC<SwiperItemProps> = (props: SwiperItemProps) => {
  return (
    <>
      <div className="carousel-slide">
        <div className="slide-text">
          <strong>{props.title}</strong>
          <span>{props.text}</span>
        </div>
      </div>
    </>
  );
};
