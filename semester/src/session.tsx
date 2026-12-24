import { ThemeToggle } from "./theme";
import {
  createContext,
  useState,
  useEffect,
  useContext,
  useRef,
  type ReactNode,
} from "react";
import { Link, useLocation } from "react-router-dom";
import { Mail, LockKeyhole, ArrowRight, Eye, EyeOff } from "lucide-react";
type User = { id: string; email: string; role: "USER" | "ADMIN" };
const Session = createContext<{
  user: User | null;
  setUser: (user: User | null) => void;
} | null>(null);
export const useSession = () => useContext(Session)!;

export async function api<T>(
  path: string,
  method = "GET",
  body?: unknown,
): Promise<T> {
  const res = await fetch("/api/" + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  }).catch(() => {
    throw Error("Нет связи с сервером. Повторите попытку.");
  });
  if (res.status === 204) return undefined as T;
  if (res.status === 401 && path.startsWith("pigs"))
    window.dispatchEvent(new Event("expired"));
  if (res.status === 401 && path === "auth/me") return null as T;
  const data = await res.json().catch(() => {
    throw Error("Сервер вернул неверный ответ");
  });
  if (!res.ok) throw Error(data.error);
  return data;
}
export function Provider({ children }: { children: ReactNode }) {
  const [user, storeUser] = useState<User | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  const events = useRef<BroadcastChannel | null>(null);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let active = true;
    const refresh = () => retry((n) => n + 1);
    const clear = () => storeUser(null);
    const channel = new BroadcastChannel("pig-account");
    events.current = channel;
    channel.onmessage = refresh;
    window.addEventListener("expired", clear);
    setStatus("loading");
    api<User | null>("auth/me")
      .then((profile) => {
        if (active) {
          storeUser(profile);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) setStatus("failed");
      });
    return () => {
      active = false;
      channel.close();
      window.removeEventListener("expired", clear);
    };
  }, [attempt]);
  function setUser(profile: User | null) {
    storeUser(profile);
    events.current?.postMessage("refresh");
  }
  if (status === "loading")
    return (
      <main className="catalog" role="status">
        Загрузка…
      </main>
    );
  if (status === "failed")
    return (
      <main className="catalog">
        <div className="empty">
          <p role="alert">Не удалось проверить сеанс. Проверьте соединение.</p>
          <button
            style={{ margin: "auto" }}
            onClick={() => retry((n) => n + 1)}
          >
            Повторить
          </button>
        </div>
      </main>
    );
  return (
    <Session.Provider value={{ user, setUser }}>{children}</Session.Provider>
  );
}
export function Brand() {
  return (
    <strong className="brand">
      <img width="44" src="/pig.svg" alt="" />
      Хрюшин дом
    </strong>
  );
}
export function Login({ register = false }) {
  const location = useLocation();
  const { setUser } = useSession();
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  return (
    <main className="entry">
      <aside>
        <Link className="logo" to="/">
          <Brand />
        </Link>
        <ThemeToggle />
        <div className="sun" />
        <div className="cloud" />
        <div className="hill" />
        <div className="field" />
        <img className="hero" alt="" src="/pig.svg" />
        <div className="flowers" aria-hidden>
          ✿　 ✧　　　　✿
        </div>
      </aside>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          try {
            setUser(
              await api<User>(
                register ? "auth/register" : "auth/login",
                "POST",
                Object.fromEntries(new FormData(e.currentTarget)),
              ),
            );
          } catch (err) {
            setError((err as Error).message);
            setBusy(false);
          }
        }}
      >
        <h1>{register ? "Регистрация" : "Вход в аккаунт"}</h1>
        <p>
          {register
            ? "Создайте свой каталог хрюш."
            : "Войдите, чтобы открыть свой каталог хрюш."}
        </p>
        <label>
          Электронная почта
          <span className="control">
            <Mail />
            <input
              autoComplete="email"
              placeholder="name@example.com"
              name="email"
              type="email"
              required
              maxLength={254}
            />
          </span>
        </label>
        <label htmlFor="password">Пароль</label>
        <span className="control">
          <LockKeyhole />
          <input
            id="password"
            autoComplete={register ? "new-password" : "current-password"}
            placeholder="Минимум 8 символов"
            name="password"
            type={show ? "text" : "password"}
            minLength={8}
            required
          />
          <button
            type="button"
            className="icon"
            aria-label={show ? "Скрыть пароль" : "Показать пароль"}
            onClick={() => setShow(!show)}
          >
            {show ? <EyeOff /> : <Eye />}
          </button>
        </span>
        {error && <p role="alert">{error}</p>}
        <button className="primary" disabled={busy}>
          {busy ? "Подождите…" : register ? "Создать аккаунт" : "Войти"}
          <ArrowRight />
        </button>
        <div className="account-link">
          {register ? "Уже есть аккаунт? " : "Нет аккаунта? "}
          <Link state={location.state} to={register ? "/login" : "/register"}>
            {register ? "Войти" : "Зарегистрироваться"}
          </Link>
        </div>
      </form>
    </main>
  );
}
