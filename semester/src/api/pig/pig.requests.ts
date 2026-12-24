import { api } from "../api";
import type { Pig, PigInput } from "./pig.dto";
export const getPigs = () => api<Pig[]>("pigs");
export const deletePig = (id: string) => api<void>("pigs/" + id, "DELETE");
export function savePig(input: PigInput, id?: string) {
  return id
    ? api<Pig>("pigs/" + id, "PUT", input)
    : api<Pig>("pigs", "POST", input);
}
