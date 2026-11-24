import { useEffect, useState } from "react";
import "./ThemeToggle.css";

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("isDark") === "true",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark-mode", isDark);
    localStorage.setItem("isDark", String(isDark));
  }, [isDark]);

  return (
    <>
      <button
        className="theme-toggle-btn"
        onClick={() => setIsDark((previous) => !previous)}
        aria-label="Переключить тему"
      >
        <span className="material-symbols-outlined">
          {isDark ? "dark_mode" : "light_mode"}
        </span>
      </button>
    </>
  );
};
