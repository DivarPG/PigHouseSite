import { ThemeToggle } from "../ThemeToggle/ThemeToggle.tsx";
import type { FC } from "react";

interface HeaderProps {
  onQuestionsClick?: () => void;
}
export const Header: FC<HeaderProps> = (props: HeaderProps) => {
  return (
    <>
      <header className="site-header">
        <a className="logo" href="/">
          Хрюшин дом
        </a>
        <nav className="site-nav" aria-label="Основная навигация">
          <a href="/pigs">Хрюши</a>
          {props.onQuestionsClick ? (
            <button type="button" onClick={props.onQuestionsClick}>
              Вопросы
            </button>
          ) : null}
        </nav>
        <ThemeToggle />
      </header>
    </>
  );
};
