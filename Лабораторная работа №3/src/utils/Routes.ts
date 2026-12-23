export const routes = {
  landingPage: "/",
  pigsCatalogPage: "/pigs",
  pigPage: "/pigs/:id",
  pigCreatePage: "/pigs/new",
  pigEditPage: "/pigs/:id/edit",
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
