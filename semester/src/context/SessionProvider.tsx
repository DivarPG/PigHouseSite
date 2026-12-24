import {
  createContext,
  useState,
  useEffect,
  useContext,
  useRef,
  type ReactNode,
} from "react";
import { getSession, type User } from "../api/auth/auth.requests";
const Session = createContext<{
  user: User | null;
  setUser: (user: User | null) => void;
} | null>(null);

export function useSession() {
  const session = useContext(Session);
  if (!session) throw Error("SessionProvider отсутствует");
  return session;
}
export function SessionProvider({ children }: { children: ReactNode }) {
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
    getSession()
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
