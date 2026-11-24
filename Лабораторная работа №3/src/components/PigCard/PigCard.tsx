import type { PigDto } from "../../api/pig/pig.dto";
import type { FC } from "react";

interface PigCardProps {
  pig: PigDto;
}

const monthFormat = new Intl.NumberFormat("ru", {
  style: "unit",
  unit: "month",
  unitDisplay: "long",
});

const yearFormat = new Intl.NumberFormat("ru", {
  style: "unit",
  unit: "year",
  unitDisplay: "long",
});

function formatAge(months: number) {
  if (months >= 12 && months % 12 === 0) {
    return yearFormat.format(months / 12);
  }
  return monthFormat.format(months);
}

export const PigCard: FC<PigCardProps> = (props: PigCardProps) => {
  return (
    <article className="card">
      <h2>
        {props.pig.name}
      </h2>
      <dl className="facts">
        <dt>Возраст</dt>
        <dd>{formatAge(props.pig.ageMonths)}</dd>

        <dt>Вес</dt>
        <dd>{props.pig.weightKg} кг</dd>

        <dt>Окрас</dt>
        <dd>{props.pig.appearance.color}</dd>
      </dl>
      <p>{props.pig.description}</p>
    </article>
  );
};
