import { Link } from "react-router";
import type { PigPlaceDto } from "../../api/pig-place/pig-place.dto.ts";
import { paths } from "../../utils/Routes.ts";
import "../../styles/cards.css";
import "./PigPlace.css";

interface PigPlaceProps {
  place: PigPlaceDto;
}

export const PigPlace = (props: PigPlaceProps) => (
  <article className="card pig-place">
    <h2>
      <Link to={paths.place(props.place.id)}>{props.place.name}</Link>
    </h2>
    <dl className="facts">
      <dt>Количество хрюш</dt>
      <dd>{props.place.pigs.length}</dd>
    </dl>
    <p>{props.place.description}</p>
  </article>
);
