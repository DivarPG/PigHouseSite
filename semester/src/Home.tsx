import { PigArt } from "./PigArt";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight, LogOut } from "lucide-react";
import { ThemeToggle } from "./theme";
import { Brand, useSession, api } from "./session";
const facts = [
  ["Умницы", "Хрюши быстро учат команды и узнают своё имя."],
  [
    "Грязевые ванны",
    "Свиньи почти не потеют, поэтому в жару охлаждаются в воде и грязи.",
  ],
  ["Долгая дружба", "Мини-пиги живут 12–20 лет."],
];
const questions = [
  [
    "Правда, что мини-пиги не вырастают?",
    "Нет, «карманных» свиней не существует. Мини-пиги растут до 3–4 лет и обычно весят 30–70 кг.",
  ],
  [
    "Чем кормить хрюшу?",
    "Специальным кормом для мини-пигов, овощами и зеленью. Сладкое и еду со стола лучше исключить.",
  ],
  [
    "Уживаются ли хрюши с другими питомцами?",
    "Чаще всего да, но знакомить их нужно постепенно и на нейтральной территории.",
  ],
];
export function Header() {
  const { user, setUser } = useSession();
  const [failed, setFailed] = useState(false);
  return (
    <header>
      <nav>
        <Link className="logo" to="/">
          <Brand />
        </Link>
        <div className="links">
          <Link to="/pigs">Хрюши</Link>
          <Link to="/places">Домики</Link>
          <Link to="/#faq">Вопросы</Link>
        </div>
        <span>
          {user?.email} {user?.role === "ADMIN" && "· ADMIN"}
        </span>
        <ThemeToggle />
        {user ? (
          <button
            onClick={async () => {
              try {
                await api("auth/logout", "POST", {});
                setUser(null);
              } catch {
                setFailed(true);
              }
            }}
          >
            <LogOut />
            Выйти
          </button>
        ) : (
          <Link to="/login">Войти</Link>
        )}
      </nav>
      {failed && (
        <p role="alert">
          Не удалось выйти. Проверьте соединение и повторите попытку.
        </p>
      )}
    </header>
  );
}
export function Home() {
  const [index, setIndex] = useState(0);
  const location = useLocation();
  useEffect(() => {
    if (location.hash === "#faq")
      document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [location]);
  return (
    <main className="catalog home">
      <section className="intro">
        <div>
          <h1>Всё о хрюшах</h1>
          <p>
            Мини-пиги умные, чистоплотные и очень любопытные. Знакомьтесь с ними
            поближе.
          </p>
          <Link className="primary" to="/pigs">
            Смотреть хрюш
          </Link>
        </div>
        <PigArt />
      </section>
      <h2>Интересно знать</h2>
      <div className="carousel">
        <button
          aria-label="Предыдущий слайд"
          onClick={() => setIndex((index + facts.length - 1) % facts.length)}
        >
          <ChevronLeft />
        </button>
        <div aria-live="polite">
          <h3>{facts[index][0]}</h3>
          <p>{facts[index][1]}</p>
        </div>
        <button
          aria-label="Следующий слайд"
          onClick={() => setIndex((index + 1) % facts.length)}
        >
          <ChevronRight />
        </button>
      </div>
      <div className="dots">
        {facts.map(([name], i) => (
          <button
            key={name}
            aria-label={"Слайд " + (i + 1)}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
      <h2 id="faq">Частые вопросы</h2>
      {questions.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </main>
  );
}
