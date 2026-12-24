import { useState, useEffect, useRef } from "react";
import type { Pig } from "../api/pig/pig.dto";
export function usePigFilters() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("latest");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    timer.current = window.setTimeout(
      () => setQuery(input.trim().toLowerCase()),
      500,
    );
    return () => clearTimeout(timer.current);
  }, [input]);

  function reset() {
    setInput("");
    setQuery("");
  }
  function apply(pigs: Pig[]) {
    const matches = pigs.filter((pig) =>
      [pig.name, pig.color, pig.description].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
    if (sort === "name")
      matches.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    if (sort === "age") matches.sort((a, b) => a.ageMonths - b.ageMonths);
    return matches;
  }
  return { input, setInput, sort, setSort, query, reset, apply };
}
