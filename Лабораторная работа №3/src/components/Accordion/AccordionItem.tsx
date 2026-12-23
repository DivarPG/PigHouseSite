import "./AccordionItem.css";
import type { FC } from "react";

interface AccordionItemProps {
  question: string;
  answer: string;
}

export const AccordionItem: FC<AccordionItemProps> = (
  props: AccordionItemProps,
) => {
  return (
    <>
      <details className="accordion-item">
        <summary className="accordion-header">
          <span className="accordion-title">{props.question}</span>
          <span className="accordion-icon material-symbols-outlined" aria-hidden="true">
            expand_more
          </span>
        </summary>
        <div className="accordion-content">{props.answer}</div>
      </details>
    </>
  );
};
