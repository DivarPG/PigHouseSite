import { useCallback, useState } from "react";
import type { CreatePigDto, PigDto, UpdatePigDto } from "../api/pig/pig.dto.ts";
import {
  createPig,
  deletePig,
  getPig,
  getPigs,
  updatePig,
} from "../api/pig/pig.requests.ts";

export const usePigs = () => {
  const [pigs, setPigs] = useState<PigDto[]>([]);
  const [pig, setPig] = useState<PigDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPigs = useCallback(async (placeId: string) => {
    setIsLoading(true);
    setError("");
    setPigs([]);

    try {
      const data = await getPigs(placeId);
      setPigs(data);
    } catch (error) {
      console.error("Ошибка загрузки каталога:", error);
      setError("Не удалось загрузить каталог.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadPig = useCallback(async (placeId: string, pigId: string) => {
    setIsLoading(true);
    setError("");
    setPig(null);

    try {
      const data = await getPig(placeId, pigId);
      setPig(data);
    } catch (error) {
      console.error("Ошибка загрузки хрюши:", error);
      setError("Не удалось загрузить хрюшу.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addPig = useCallback(async (placeId: string, data: CreatePigDto) => {
    return await createPig(placeId, data);
  }, []);

  const editPig = useCallback(
    async (placeId: string, pigId: string, data: UpdatePigDto) => {
      return await updatePig(placeId, pigId, data);
    },
    [],
  );

  const removePig = useCallback(async (placeId: string, pigId: string) => {
    await deletePig(placeId, pigId);
  }, []);

  return {
    pigs,
    pig,
    isLoading,
    error,
    loadPigs,
    loadPig,
    addPig,
    editPig,
    removePig,
  };
};
