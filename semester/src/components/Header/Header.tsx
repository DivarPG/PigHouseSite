import "./Header.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import { logout } from "../../api/auth/auth.requests";
import { useSession } from "../../context/SessionProvider";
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
