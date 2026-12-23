export const routes = {
  landingPage: "/",
  placesCatalogPage: "/places",
  placeCreatePage: "/places/new",
  placeEditPage: "/places/:placeId/edit",
  pigsCatalogPage: "/places/:placeId",
  pigPage: "/places/:placeId/pigs/:pigId",
  pigCreatePage: "/places/:placeId/pigs/new",
  pigEditPage: "/places/:placeId/pigs/:pigId/edit",
};

export const paths = {
  place: (placeId: string) => `/places/${encodeURIComponent(placeId)}`,
  placeEdit: (placeId: string) => `/places/${encodeURIComponent(placeId)}/edit`,
  pigCreate: (placeId: string) =>
    `/places/${encodeURIComponent(placeId)}/pigs/new`,
  pig: (placeId: string, pigId: string) =>
    `/places/${encodeURIComponent(placeId)}/pigs/${encodeURIComponent(pigId)}`,
  pigEdit: (placeId: string, pigId: string) =>
    `/places/${encodeURIComponent(placeId)}/pigs/${encodeURIComponent(pigId)}/edit`,
};
