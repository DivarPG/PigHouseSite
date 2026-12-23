import { api } from "../api.ts";
import type { PigPlaceDto } from "./pig-place.dto.ts";

export const getPlaces = async (): Promise<PigPlaceDto[]> => {
  const response = await api.get<PigPlaceDto[]>("/places");
  return response.data;
};

export const getPlace = async (id: string): Promise<PigPlaceDto> => {
  const response = await api.get<PigPlaceDto>(
    `/places/${encodeURIComponent(id)}`,
  );

  return response.data;
};

