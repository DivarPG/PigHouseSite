import type { CreatePigDto, PigDto, UpdatePigDto } from "../api/pig/pig.dto.ts";
import { useCallback, useState } from "react";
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

  const loadPigs = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const pigs = await getPigs();
      setPigs(pigs);
    } catch (error) {
      console.error("Ошибка загрузки каталога:", error);
      setError("Не удалось загрузить каталог");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadPig = useCallback(async (id: string) => {
    setIsLoading(true);
    setError("");
    setPig(null);

    try {
      const pig = await getPig(id);
      setPig(pig);
    } catch (error) {
      console.error("Ошибка загрузки хрюши:", error);
      setError("Не удалось загрузить хрюшу");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addPig = useCallback(async (data: CreatePigDto) => {
    return await createPig(data);
  }, []);

  const editPig = useCallback(async (id: string, data: UpdatePigDto) => {
    return await updatePig(id, data);
  }, []);

  const removePig = useCallback(async (id: string) => {
    await deletePig(id);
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
