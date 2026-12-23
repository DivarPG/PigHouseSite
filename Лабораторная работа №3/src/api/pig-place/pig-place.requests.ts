import { api } from "../api.ts";
import type {
  CreatePigPlaceDto,
  PigPlaceDto,
  UpdatePigPlaceDto,
} from "./pig-place.dto.ts";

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

export const createPlace = async (
  data: CreatePigPlaceDto,
): Promise<PigPlaceDto> => {
  const response = await api.post<PigPlaceDto>("/places", {
    ...data,
    pigs: [],
  });

  return response.data;
};

export const updatePlace = async (
  id: string,
  data: UpdatePigPlaceDto,
): Promise<PigPlaceDto> => {
  const response = await api.patch<PigPlaceDto>(
    `/places/${encodeURIComponent(id)}`,
    data,
  );

  return response.data;
};

export const deletePlace = async (id: string): Promise<void> => {
  await api.delete(`/places/${encodeURIComponent(id)}`);
};
