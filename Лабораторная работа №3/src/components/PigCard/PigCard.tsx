import "../../styles/cards.css";
import "../../styles/panels.css";
import "./PigCard.css";
import type { PigDto } from "../../api/pig/pig.dto";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { formatAge } from "../../utils/formatAge.ts";
import { paths } from "../../utils/Routes.ts";

export interface PigCardProps {
  pig: PigDto;
  placeId: string;
  actions?: ReactNode;
  isDetails?: boolean;
}

export const PigCard = (props: PigCardProps) => {
  return (
    <article
      className={props.isDetails ? "card pig-card pig-panel" : "card pig-card"}
    >
      {!props.isDetails && (
        <h2>
          <Link to={paths.pig(props.placeId, props.pig.id)}>
            {props.pig.name}
          </Link>
        </h2>
      )}
      <dl className="facts">
        <dt>Возраст</dt>
        <dd>{formatAge(props.pig.ageMonths)}</dd>

        <dt>Вес</dt>
        <dd>{props.pig.weightKg} кг</dd>

        <dt>Окрас</dt>
        <dd>{props.pig.appearance.color}</dd>

        {props.isDetails && (
          <>
            <dt>Особая примета</dt>
            <dd>{props.pig.appearance.distinctiveMark || "Не указана"}</dd>
          </>
        )}
      </dl>
      <p>{props.pig.description}</p>
      {props.actions && (
        <div className="catalog-actions pig-detail-actions">
          {props.actions}
        </div>
      )}
    </article>
  );
};
