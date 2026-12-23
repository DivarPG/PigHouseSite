import "./Header.css";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle.tsx";
import type { FC } from "react";
import { Link } from "react-router";
import { routes } from "../../utils/Routes";

interface HeaderProps {
  onQuestionsClick?: () => void;
}
export const Header: FC<HeaderProps> = (props: HeaderProps) => {
  return (
    <>
      <header className="site-header">
        <Link className="logo" to={routes.landingPage}>
          Хрюшин дом
        </Link>
        <nav className="site-nav" aria-label="Основная навигация">
          <Link to={routes.placesCatalogPage}>Хрюши</Link>
          {props.onQuestionsClick ? (
            <button type="button" onClick={props.onQuestionsClick}>
              Вопросы
            </button>
          ) : (
            <Link to={routes.landingPage} state={{ scrollToFaq: true }}>
              Вопросы
            </Link>
          )}
        </nav>
        <ThemeToggle />
      </header>
    </>
  );
};
