import "./SwiperPagination.css";
import type { FC } from "react";

interface PaginationProps {
  pageCount: number;
  activeIndex: number;
  onPageChange: (index: number) => void;
}
export const SwiperPagination: FC<PaginationProps> = (
  props: PaginationProps,
) => {
  if (props.pageCount <= 1) return null;
  const indices = Array.from({ length: props.pageCount }, (_, index) => index);

  return (
    <>
      <div className="carousel-pagination">
        {indices.map((index) => {
          return (
            <button
              key={index}
              type="button"
              className={
                index === props.activeIndex
                  ? "pagination-dot active"
                  : "pagination-dot"
              }
              onClick={() => props.onPageChange(index)}
              aria-label={`Слайд ${index + 1}`}
            />
          );
        })}
      </div>
    </>
  );
};
