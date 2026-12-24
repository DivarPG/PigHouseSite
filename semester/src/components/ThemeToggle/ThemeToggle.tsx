import "./ThemeToggle.css";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
export function ThemeToggle() {
  const [dark, setDark] = useState(
    document.documentElement.classList.contains("dark-mode"),
  );
  useEffect(() => {
    const synchronize = (event: StorageEvent) => {
      if (event.key === "isDark") setDark(event.newValue === "true");
    };
    window.addEventListener("storage", synchronize);
    return () => window.removeEventListener("storage", synchronize);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark-mode", dark);
    try {
      localStorage.setItem("isDark", String(dark));
    } catch {
      /* Выбор действует до закрытия страницы. */
    }
  }, [dark]);
  return (
    <button
      type="button"
      className="theme-toggle-btn"
      title={dark ? "Светлая тема" : "Тёмная тема"}
      aria-label="Переключить тему"
      aria-pressed={dark}
      onClick={() => setDark(!dark)}
    >
      {dark ? <Moon /> : <Sun />}
    </button>
  );
}
