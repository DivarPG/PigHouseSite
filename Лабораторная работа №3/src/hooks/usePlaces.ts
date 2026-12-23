import { useCallback, useState } from "react";
import type { PigPlaceDto } from "../api/pig-place/pig-place.dto.ts";
import { getPlace, getPlaces } from "../api/pig-place/pig-place.requests.ts";

export const usePlaces = () => {
  const [places, setPlaces] = useState<PigPlaceDto[]>([]);
  const [place, setPlace] = useState<PigPlaceDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPlaces = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      setPlaces(await getPlaces());
    } catch (error) {
      console.error("Ошибка загрузки домиков:", error);
      setError("Не удалось загрузить домики.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadPlace = useCallback(async (placeId: string) => {
    setIsLoading(true);
    setError("");
    setPlace(null);
    try {
      setPlace(await getPlace(placeId));
    } catch (error) {
      console.error("Ошибка загрузки домика:", error);
      setError("Не удалось загрузить домик. Возможно, он был удалён.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { places, place, isLoading, error, loadPlaces, loadPlace };
};
