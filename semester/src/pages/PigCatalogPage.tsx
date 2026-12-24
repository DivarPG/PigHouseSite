import { Link, useMatch, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { PigArt } from "../components/PigArt/PigArt";
import { useSession } from "../context/SessionProvider";
import { PigForm, type Action } from "../components/PigForm/PigForm";
import { PigCard } from "../components/PigCard/PigCard";
import { PigFilters } from "../components/PigFilters/PigFilters";
import { usePigs } from "../hooks/usePigs";
import { usePigFilters } from "../hooks/usePigFilters";
import { paths, routes } from "../utils/Routes";
import type { Pig } from "../api/pig/pig.dto";

export function PigCatalogPage() {
  const { placeId, pigId } = useParams();
  const { user } = useSession();
  const navigate = useNavigate();
  const creating = useMatch(routes.pigCreate);
  const editing = useMatch(routes.pigEdit);
  const { data, error, retry, update } = usePigs();
  const filters = usePigFilters();
  const [dialog, setAction] = useState<Action>();
  const base = placeId ? paths.place(placeId) : routes.pigs;
  if (error)
    return (
      <main className="container section" role="alert">
        {error}
        <button onClick={retry}>Повторить загрузку</button>
      </main>
    );
  if (!data)
    return (
      <main className="container section" role="status">
        Загрузка…
      </main>
    );
  const { places, pigs } = data;
  const place = places.find((item) => item.id === placeId);
  const residents = placeId
    ? pigs.filter((pig) => pig.placeId === placeId)
    : pigs;
  const selected = residents.find((pig) => pig.id === pigId);
  if ((placeId && !place) || (pigId && !selected))
    return (
      <main className="container section">
        <p role="alert">Запись не найдена</p>
        <Link to={routes.pigs}>Все хрюши</Link>
      </main>
    );
  const list = selected ? [selected] : filters.apply(residents);
  const admin = user?.role === "ADMIN";
  let action = dialog;
  if (creating) action = { mode: "add" };
  if (editing && selected) action = { mode: "edit", pig: selected };
  function close() {
    setAction(undefined);
    if (creating || editing) navigate(base, { replace: true });
  }
  function save(pig: Pig, remove: boolean) {
    update(pig, remove);
    if (!remove) filters.reset();
    if (
      selected &&
      !editing &&
      (remove || (placeId && pig.placeId !== placeId))
    )
      navigate(base);
  }
  return (
    <main className="container catalog section">
      {(placeId || pigId) && (
        <Link to={pigId ? base : "/places"}>
          ← {pigId ? "К списку" : "Все домики"}
        </Link>
      )}
      <h1>
        {pigId
          ? "Карточка хрюши"
          : (place?.name ?? (admin ? "Все хрюши" : "Мои хрюши"))}
      </h1>
      <div className="catalog-actions">
        <button
          hidden={!!pigId}
          className="btn"

          onClick={() => setAction({ mode: "add" })}
        >
          Добавить хрюшу
        </button>
      </div>
      {place && !pigId && <p>{place.description}</p>}

      {!pigId && (
        <PigFilters
          input={filters.input}
          setInput={filters.setInput}
          sort={filters.sort}
          setSort={filters.setSort}
        />
      )}
      {list.length === 0 && (
        <div className="empty">
          <PigArt width={130} />
          <h2>{filters.query ? "Ничего не найдено" : "Здесь пока нет хрюш"}</h2>
          <p>
            {filters.query
              ? "Попробуйте другой запрос."
              : "Добавьте первую хрюшу в каталог."}
          </p>
        </div>
      )}
      <div className="grid">
        {list.map((p) => (
          <PigCard
            key={p.id}
            pig={p}
            details={!!pigId}
            onEdit={() => setAction({ mode: "edit", pig: p })}
            onDelete={() => setAction({ mode: "delete", pig: p })}
          />
        ))}
      </div>

      {action && (
        <PigForm
          action={action}
          places={places}
          placeId={placeId}
          close={close}
          update={save}
        />
      )}
    </main>
  );
}
