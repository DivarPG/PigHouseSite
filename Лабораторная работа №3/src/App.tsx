import { useRoutes } from "./hooks/useRoutes.tsx";
import { BrowserRouter } from "react-router";

function App() {
  const routes = useRoutes();
  return <BrowserRouter>{routes}</BrowserRouter>;
}

export default App;
