import { ThemeToggle } from "./theme";
import "./theme.css";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Plus, Search, LogOut, Pencil, Trash2 } from "lucide-react";
import { Brand, Provider, useSession, Login, api } from "./session";
import { Editor, type Action, type Pig } from "./Editor";
import "./base.css";
import "./catalog.css";

function Catalog() {
  const { user, setUser } = useSession();
  const [items, setItems] = useState<Pig[]>();
  const [error, setError] = useState("");
  const [logoutError, setLogoutError] = useState(false);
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
    api<Pig[]>("pigs")
      .then(setItems)
      .catch((err) => setError(err.message));
  }
  useEffect(load, []);
  const list = items?.filter((p) =>
    [p.name, p.color, p.description].some((s) =>
      s.toLowerCase().includes(query),
    ),
  );
  if (sort === "name") list?.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  if (sort === "age") list?.sort((a, b) => a.ageMonths - b.ageMonths);
  const admin = user?.role === "ADMIN";
  return (
    <>
      <header>
        <nav>
          <Brand />
          <ThemeToggle />
          <span>
            {user?.email} {admin && "· ADMIN"}
          </span>
          <button
            onClick={async () => {
              try {
                await api("auth/logout", "POST", {});
                setUser(null);
              } catch {
                setLogoutError(true);
              }
            }}
          >
            <LogOut />
            Выйти
          </button>
        </nav>
      </header>
      <main className="catalog">
        {logoutError && (
          <p role="alert">
            Не удалось выйти. Проверьте связь и нажмите «Выйти» ещё раз.
          </p>
        )}
        <section>
          <h1>{admin ? "Все хрюши" : "Мои хрюши"}</h1>
          <button
            className="primary"
            disabled={!items}
            onClick={() => setAction({ mode: "add" })}
          >
            <Plus />
            Добавить хрюшу
          </button>
        </section>
        <div className="row">
          <span className="control">
            <Search />
            <input
              aria-label="Поиск"
              type="search"
              placeholder="Кличка, окрас или описание"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </span>
          <select
            aria-label="Сортировка"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="latest">Сначала новые</option>
            <option value="name">По кличке</option>
            <option value="age">По возрасту</option>
          </select>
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
            <img src="/pig.svg" width="130" alt="" />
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
            <article key={p.id}>
              <div className="row">
                <img width="66" alt="" src="/pig.svg" />
                <div>
                  <h2>{p.name}</h2>
                  {p.color}
                </div>
              </div>
              <div className="stats">
                {p.ageMonths} мес.　·　{p.weightKg} кг
              </div>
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
            close={() => setAction(undefined)}
            update={(p, remove) => {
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
  const { user } = useSession();
  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <Login key="login" />}
      />
      <Route
        path="/register"
        element={
          user ? <Navigate to="/" replace /> : <Login key="register" register />
        }
      />
      <Route
        path="/"
        element={
          user ? <Catalog key={user.id} /> : <Navigate to="/login" replace />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Provider>
      <App />
    </Provider>
  </BrowserRouter>,
);
