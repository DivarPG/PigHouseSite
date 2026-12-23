import {
  createContext,
  useState,
  useEffect,
  useContext,
  type ReactNode,
} from "react";
import { Link } from "react-router-dom";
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
  });
  if (res.status === 204) return undefined as T;
  if (res.status === 401 && path.startsWith("pigs"))
    window.dispatchEvent(new Event("expired"));
  const data = await res.json();
  if (!res.ok) throw Error(data.error);
  return data;
}
export function Provider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const clear = () => setUser(null);
    window.addEventListener("expired", clear);
    api<User>("auth/me")
      .then(setUser)
      .catch(clear)
      .finally(() => setLoading(false));
    return () => window.removeEventListener("expired", clear);
  }, []);
  return (
    <Session.Provider value={{ user, setUser }}>
      {loading ? <p>Загрузка…</p> : children}
    </Session.Provider>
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
  const { setUser } = useSession();
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  return (
    <main className="entry">
      <aside>
        <Brand />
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
        <center>
          {register ? "Уже есть аккаунт? " : "Нет аккаунта? "}
          <Link to={register ? "/login" : "/register"}>
            {register ? "Войти" : "Зарегистрироваться"}
          </Link>
        </center>
      </form>
    </main>
  );
}
