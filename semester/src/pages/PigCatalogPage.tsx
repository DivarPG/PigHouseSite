import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Search } from "lucide-react";
import { PigArt } from "../components/PigArt/PigArt";
import { useSession } from "../context/SessionProvider";
import { api } from "../api/api";
import { PigForm, type Action } from "../components/PigForm/PigForm";
import { PigCard } from "../components/PigCard/PigCard";
import type { Pig } from "../api/pig/pig.dto";
import type { Place } from "../api/pig-place/pig-place.dto";
export function PigCatalogPage() {
  const { placeId, pigId } = useParams();
  const navigate = useNavigate();
  const path = useLocation().pathname;
  const base = placeId ? "/places/" + placeId : "/pigs";
  const [places, setPlaces] = useState<Place[]>([]);
  const place = places.find((x) => x.id === placeId);
  const { user } = useSession();
  const [items, setItems] = useState<Pig[]>();
  const [error, setError] = useState("");

  const [action, setAction] = useState<Action>();
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("latest");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    timer.current = window.setTimeout(
      () => setQuery(input.trim().toLowerCase()),
      500,
    );
    return () => clearTimeout(timer.current);
  }, [input]);
  function load() {
    setError("");
    Promise.all([api<Pig[]>("pigs"), api<Place[]>("places")])
      .then(([pigs, houses]) => {
        setPlaces(houses);
        setItems(pigs);
        const selected = pigs.find(
          (p) => p.id === pigId && p.placeId === placeId,
        );
        if (path.endsWith("/new") && houses.some((x) => x.id === placeId))
          setAction({ mode: "add" });
        if (path.endsWith("/edit") && selected)
          setAction({ mode: "edit", pig: selected });
      })
      .catch((err) => setError(err.message));
  }
  useEffect(load, []);
  const list = items
    ?.filter(
      (p) => (!placeId || p.placeId === placeId) && (!pigId || p.id === pigId),
    )
    .filter((p) =>
      [p.name, p.color, p.description].some((s) =>
        s.toLowerCase().includes(query),
      ),
    );
  if (sort === "name") list?.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  if (sort === "age") list?.sort((a, b) => a.ageMonths - b.ageMonths);
  if (
    items &&
    ((placeId && !place) ||
      (pigId &&
        !items.some(
          (x) => x.id === pigId && (!placeId || x.placeId === placeId),
        )))
  )
    return (
      <main className="container catalog section">
        <p role="alert">Запись не найдена</p>
        <Link to="/pigs">Все хрюши</Link>
      </main>
    );
  const admin = user?.role === "ADMIN";
  return (
    <>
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
            disabled={!items}
            onClick={() => setAction({ mode: "add" })}
          >
            Добавить хрюшу
          </button>
        </div>
        {place && !pigId && <p>{place.description}</p>}
        <div className="row" hidden={!!pigId}>
          <span className="control">
            <Search />
            <input
              aria-label="Поиск"
              type="search"
              placeholder="Кличка, окрас, описание"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </span>
          <div className="sort-field">
            <select
              aria-label="Сортировка"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="latest">Сначала новые</option>
              <option value="name">По кличке</option>
              <option value="age">По возрасту</option>
            </select>
            <ChevronDown aria-hidden="true" size={20} />
          </div>
        </div>
        {error && (
          <div role="alert">
            {error}
            <button onClick={load}>Повторить загрузку</button>
          </div>
        )}
        {!items && !error && <p>Загрузка…</p>}
        {list?.length === 0 && (
          <div className="empty">
            <PigArt width={130} />
            <h2>{query ? "Ничего не найдено" : "Здесь пока нет хрюш"}</h2>
            <p>
              {query
                ? "Попробуйте другой запрос."
                : "Добавьте первую хрюшу в каталог."}
            </p>
          </div>
        )}
        <div className="grid">
          {list?.map((p) => (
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
            close={() => {
              setAction(undefined);
              if (path.endsWith("/edit") || path.endsWith("/new"))
                navigate(base, { replace: true });
            }}
            update={(p, remove) => {
              if (pigId && (remove || (placeId && p.placeId !== placeId)))
                navigate(base);
              setItems((old) =>
                remove
                  ? old?.filter((x) => x.id !== p.id)
                  : action.mode === "add"
                    ? [p, ...old!]
                    : old?.map((x) => (x.id === p.id ? p : x)),
              );
              if (!remove) {
                setInput("");
                setQuery("");
              }
            }}
          />
        )}
      </main>
    </>
  );
}
