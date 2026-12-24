import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import type { Pig } from "../../api/pig/pig.dto";
import { useSession } from "../../context/SessionProvider";
interface Props {
  pig: Pig;
  details: boolean;
  onEdit: () => void;
  onDelete: () => void;
}
export function PigCard({ pig, details, onEdit, onDelete }: Props) {
  const { user } = useSession();
  const admin = user?.role === "ADMIN";
  return (
    <article className="card">
      <h2>
        {details ? (
          pig.name
        ) : (
          <Link
            to={
              (pig.placeId ? "/places/" + pig.placeId : "") + "/pigs/" + pig.id
            }
          >
            {pig.name}
          </Link>
        )}
      </h2>
      <dl className="facts">
        <dt>Возраст</dt>
        <dd>{pig.ageMonths} мес.</dd>
        <dt>Вес</dt>
        <dd>{pig.weightKg} кг</dd>
        <dt>Окрас</dt>
        <dd>{pig.color}</dd>
      </dl>
      {pig.place && (
        <p>
          Домик «<Link to={"/places/" + pig.placeId}>{pig.place.name}</Link>»
        </p>
      )}
      {details && <p>Особая примета — {pig.distinctiveMark || "Не указана"}</p>}
      <p>{pig.description}</p>
      <footer>
        <small>{admin && pig.owner.email}</small>
        <button className="icon" aria-label="Редактировать" onClick={onEdit}>
          <Pencil />
        </button>
        <button className="icon" aria-label="Удалить" onClick={onDelete}>
          <Trash2 />
        </button>
      </footer>
    </article>
  );
}
