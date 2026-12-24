export const routes = {
  home: "/",
  login: "/login",
  register: "/register",
  places: "/places",
  placeCreate: "/places/new",
  placeEdit: "/places/:placeId/edit",
  pigs: "/pigs",
  pig: "/pigs/:pigId",
  place: "/places/:placeId",
  placePig: "/places/:placeId/pigs/:pigId",
  pigCreate: "/places/:placeId/pigs/new",
  pigEdit: "/places/:placeId/pigs/:pigId/edit",
} as const;
export const paths = {
  place: (id: string) => "/places/" + id,
  pig: (id: string, placeId: string | null) =>
    (placeId ? "/places/" + placeId : "") + "/pigs/" + id,
};
