import { ThemeToggle } from "./components/ThemeToggle/ThemeToggle.tsx";
import { Accordion } from "./components/Accordion/Accordion.tsx";

export default function App() {
  return <><ThemeToggle /><main className="container"><h1>Хрюшин дом</h1><section className="section"><h2>Частые вопросы</h2><Accordion /></section></main></>;
}
