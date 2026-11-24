import { api } from "../api";
import type { PigDto } from "./pig.dto";

export const fetchPigs = async (): Promise<PigDto[]> => {
  const response = await api.get<PigDto[]>("/pigs.json");
  return response.data;
};

