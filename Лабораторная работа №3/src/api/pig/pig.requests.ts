import { api } from "../api.ts";
import { getPlace } from "../pig-place/pig-place.requests.ts";
import type { CreatePigDto, PigDto, UpdatePigDto } from "./pig.dto.ts";

const savePigs = async (placeId: string, pigs: PigDto[]): Promise<void> => {
  await api.patch(`/places/${encodeURIComponent(placeId)}`, {
    pigs,
  });
};

export const getPigs = async (placeId: string): Promise<PigDto[]> => {
  const place = await getPlace(placeId);
  return place.pigs;
};

export const getPig = async (
  placeId: string,
  pigId: string,
): Promise<PigDto> => {
  const pigs = await getPigs(placeId);
  const pig = pigs.find((pig) => pig.id === pigId);

  if (!pig) {
    throw new Error("Хрюша не найдена.");
  }

  return pig;
};

export const createPig = async (
  placeId: string,
  data: CreatePigDto,
): Promise<PigDto> => {
  const pigs = await getPigs(placeId);

  const addedPig: PigDto = {
    ...data,
    id: crypto.randomUUID(),
  };

  await savePigs(placeId, [...pigs, addedPig]);

  return addedPig;
};

export const updatePig = async (
  placeId: string,
  pigId: string,
  data: UpdatePigDto,
): Promise<PigDto> => {
  const pigs = await getPigs(placeId);
  const pig = pigs.find((pig) => pig.id === pigId);

  if (!pig) {
    throw new Error("Хрюша не найдена.");
  }

  const updatedPig: PigDto = {
    ...pig,
    ...data,
    id: pig.id,
  };

  const updatedPigs = pigs.map((item) =>
    item.id === pigId ? updatedPig : item,
  );

  await savePigs(placeId, updatedPigs);

  return updatedPig;
};

export const deletePig = async (
  placeId: string,
  pigId: string,
): Promise<void> => {
  const pigs = await getPigs(placeId);

  if (!pigs.some((pig) => pig.id === pigId)) {
    throw new Error("Хрюша не найдена.");
  }

  const updatedPigs = pigs.filter((pig) => pig.id !== pigId);

  await savePigs(placeId, updatedPigs);
};
