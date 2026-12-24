import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import { useRoutes } from "./hooks/useRoutes";
export function App() {
  const page = useRoutes();
  return (
    <>
      <Header />
      {page}
      <Footer />
    </>
  );
}
