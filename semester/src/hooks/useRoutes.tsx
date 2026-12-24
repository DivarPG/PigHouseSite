import {
  Navigate,
  Outlet,
  useLocation,
  useRoutes as useRouter,
} from "react-router-dom";
import { routes } from "../utils/Routes";
import { useSession } from "../context/SessionProvider";
import { LandingPage } from "../pages/LandingPage";
import { AuthPage } from "../pages/AuthPage";
import { PigCatalogPage } from "../pages/PigCatalogPage";
import { PlacesCatalogPage } from "../pages/PlacesCatalogPage";

function ProtectedRoutes() {
  const { user } = useSession();
  const { pathname } = useLocation();
  if (!user)
    return <Navigate to={routes.login} state={{ from: pathname }} replace />;
  return <Outlet key={user.id} />;
}
export function useRoutes() {
  const { user } = useSession();
  const { state, hash, pathname } = useLocation();
  const from = state?.from;
  const destination =
    typeof from === "string" && /^\/(places|pigs)(\/|$)/.test(from)
      ? from
      : routes.pigs;
  const redirect = <Navigate to={destination} replace />;
  return useRouter([
    { path: routes.home, element: <LandingPage /> },
    { path: "/about", element: <Navigate to={"/" + hash} replace /> },
    { path: routes.login, element: user ? redirect : <AuthPage key="login" /> },
    {
      path: routes.register,
      element: user ? redirect : <AuthPage key="register" register />,
    },
    {
      element: <ProtectedRoutes />,
      children: [
        ...[routes.places, routes.placeCreate, routes.placeEdit].map(
          (path) => ({ path, element: <PlacesCatalogPage /> }),
        ),
        ...[
          routes.pigs,
          routes.pig,
          routes.place,
          routes.placePig,
          routes.pigCreate,
          routes.pigEdit,
        ].map((path) => ({ path, element: <PigCatalogPage key={pathname} /> })),
      ],
    },
    { path: "*", element: <Navigate to={routes.home} replace /> },
  ]);
}
