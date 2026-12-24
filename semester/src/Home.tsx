import { PigArt } from "./PigArt";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ChevronLeft, ChevronRight, LogOut } from "lucide-react";
import { ThemeToggle } from "./theme";
import { useSession } from "./context/SessionProvider";
import { logout } from "./api/auth/auth.requests";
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
      <nav className="site-header" aria-label="Основная навигация">
        <Link className="logo" to="/">
          <strong>Хрюшин дом</strong>
        </Link>
        <div className="site-nav">
          <Link to="/pigs">Хрюши</Link>
          <Link to="/places">Домики</Link>
          <Link to="/#faq">Вопросы</Link>
        </div>
        {user && (
          <span className="account" title={user.email}>
            {user.email} {user.role === "ADMIN" && "· ADMIN"}
          </span>
        )}
        <ThemeToggle />
        {user ? (
          <button
            className="sign"
            onClick={async () => {
              try {
                await logout();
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
          <Link className="sign" to="/login">
            Войти
          </Link>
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
    <main className="container">
      <section className="hero intro">
        <div>
          <h1>Всё о хрюшах</h1>
          <p>
            Мини-пиги умные, чистоплотные и очень любопытные. Знакомьтесь с ними
            поближе.
          </p>
          <Link className="btn" to="/pigs">
            Смотреть хрюш
          </Link>
        </div>
        <PigArt className="hero__art" />
      </section>
      <section className="section">
        <h2>Интересно знать</h2>
        <div className="carousel">
          <button
            className="carousel-btn prev"
            aria-label="Предыдущий слайд"
            onClick={() => setIndex((index + facts.length - 1) % facts.length)}
          >
            <ChevronLeft />
          </button>
          <div className="carousel-slide" aria-live="polite">
            <div className="slide-text">
              <strong>{facts[index][0]}</strong>
              <span>{facts[index][1]}</span>
            </div>
          </div>
          <button
            className="carousel-btn next"
            aria-label="Следующий слайд"
            onClick={() => setIndex((index + 1) % facts.length)}
          >
            <ChevronRight />
          </button>
          <div className="carousel-pagination">
            {facts.map(([name], i) => (
              <button
                className={
                  i === index ? "pagination-dot active" : "pagination-dot"
                }
                key={name}
                aria-label={"Слайд " + (i + 1)}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </section>
      <section id="faq" className="section">
        <h2>Частые вопросы</h2>
        <div className="accordion">
          {questions.map(([q, a]) => (
            <details className="accordion-item" key={q}>
              <summary className="accordion-header">
                {q}
                <ChevronDown className="accordion-icon" />
              </summary>
              <p className="accordion-content">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
