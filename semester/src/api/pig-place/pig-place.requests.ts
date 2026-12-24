import { api } from "../api";
import type { Place } from "./pig-place.dto";
export const getPlaces = () => api<Place[]>("places");
export const deletePlace = (id: string) => api<void>("places/" + id, "DELETE");
export function savePlace(
  data: Pick<Place, "name" | "description">,
  id?: string,
) {
  return id
    ? api<Place>("places/" + id, "PUT", data)
    : api<Place>("places", "POST", data);
}
