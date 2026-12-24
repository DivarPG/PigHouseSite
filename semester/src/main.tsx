import { PigArt } from "./components/PigArt/PigArt";
import { Header } from "./components/Header/Header";
import { LandingPage } from "./pages/LandingPage";
import { PlacesCatalogPage } from "./pages/PlacesCatalogPage";
import type { Place } from "./api/pig-place/pig-place.dto";
import { Link, useParams, useNavigate, useLocation } from "react-router-dom";

import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ChevronDown, Search, Pencil, Trash2 } from "lucide-react";
import { SessionProvider, useSession } from "./context/SessionProvider";
import { api } from "./api/api";
import { AuthPage } from "./pages/AuthPage";
import { Editor, type Action, type Pig } from "./Editor";
import "./base.css";
import "./theme.css";
import "./catalog.css";

function Catalog() {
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
            <article className="card" key={p.id}>
              <h2>
                {pigId ? (
                  p.name
                ) : (
                  <Link
                    to={
                      (p.placeId ? "/places/" + p.placeId : "") +
                      "/pigs/" +
                      p.id
                    }
                  >
                    {p.name}
                  </Link>
                )}
              </h2>
              <dl className="facts">
                <dt>Возраст</dt>
                <dd>{p.ageMonths} мес.</dd>
                <dt>Вес</dt>
                <dd>{p.weightKg} кг</dd>
                <dt>Окрас</dt>
                <dd>{p.color}</dd>
              </dl>
              {p.place && (
                <p>
                  Домик «<Link to={"/places/" + p.placeId}>{p.place.name}</Link>
                  »
                </p>
              )}
              {pigId && (
                <p>Особая примета — {p.distinctiveMark || "Не указана"}</p>
              )}
              <p>{p.description}</p>
              <footer>
                <small>{admin && p.owner.email}</small>
                <button
                  className="icon"
                  aria-label="Редактировать"
                  onClick={() => setAction({ mode: "edit", pig: p })}
                >
                  <Pencil />
                </button>
                <button
                  className="icon"
                  aria-label="Удалить"
                  onClick={() => setAction({ mode: "delete", pig: p })}
                >
                  <Trash2 />
                </button>
              </footer>
            </article>
          ))}
        </div>
        {action && (
          <Editor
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
function App() {
  const location = useLocation();
  const from = location.state?.from;
  const destination =
    typeof from === "string" && /^\/(places|pigs)(\/|$)/.test(from)
      ? from
      : "/pigs";
  const { user } = useSession();
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/about"
          element={<Navigate replace to={"/" + location.hash} />}
        />
        {["/places", "/places/new", "/places/:placeId/edit"].map((path) => (
          <Route
            key={path}
            path={path}
            element={
              user ? (
                <PlacesCatalogPage />
              ) : (
                <Navigate
                  to="/login"
                  state={{ from: location.pathname }}
                  replace
                />
              )
            }
          />
        ))}
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to={destination} replace />
            ) : (
              <AuthPage key="login" />
            )
          }
        />
        <Route
          path="/register"
          element={
            user ? (
              <Navigate to={destination} replace />
            ) : (
              <AuthPage key="register" register />
            )
          }
        />
        {[
          "/pigs",
          "/places/:placeId",
          "/places/:placeId/pigs/new",
          "/places/:placeId/pigs/:pigId/edit",
          "/places/:placeId/pigs/:pigId",
          "/pigs/:pigId",
        ].map((path) => (
          <Route
            key={path}
            path={path}
            element={
              user ? (
                <Catalog key={user.id + location.pathname} />
              ) : (
                <Navigate
                  to="/login"
                  state={{ from: location.pathname }}
                  replace
                />
              )
            }
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer className="site-footer">
        <p>© 2026 Хрюшин дом</p>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <SessionProvider>
      <App />
    </SessionProvider>
  </BrowserRouter>,
);
