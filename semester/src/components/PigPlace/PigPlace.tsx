import { Link } from "react-router-dom";
import type { Place } from "../../api/pig-place/pig-place.dto";
import { useSession } from "../../context/SessionProvider";
export function PigPlace({
  place,
  onDelete,
}: {
  place: Place;
  onDelete: () => void;
}) {
  const { user } = useSession();
  return (
    <article className="card">
      <h2>
        <Link to={"/places/" + place.id}>{place.name}</Link>
      </h2>
      <dl className="facts">
        <dt>Количество хрюш</dt>
        <dd>{place._count.pigs}</dd>
      </dl>
      <p>{place.description}</p>
      {user?.role === "ADMIN" && <small>{place.owner.email}</small>}
      <footer>
        <Link to={"/places/" + place.id + "/edit"}>Редактировать</Link>
        <button onClick={onDelete}>Удалить</button>
      </footer>
    </article>
  );
}
