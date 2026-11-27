import { api } from "../api";
import type { CreatePigDto, PigDto, UpdatePigDto } from "./pig.dto";

export const getPigs = async (): Promise<PigDto[]> => {
  const response = await api.get<PigDto[]>("/pigs");
  return response.data;
};

export const getPig = async (id: string): Promise<PigDto> => {
  const response = await api.get<PigDto>(`/pigs/${id}`);
  return response.data;
};

export const createPig = async (data: CreatePigDto): Promise<PigDto> => {
  const response = await api.post<PigDto>("/pigs", data);
  return response.data;
};

export const updatePig = async (
  id: string,
  data: UpdatePigDto,
): Promise<PigDto> => {
  const response = await api.patch<PigDto>(`/pigs/${id}`, data);
  return response.data;
};

export const deletePig = async (id: string): Promise<void> => {
  await api.delete(`/pigs/${id}`);
};
