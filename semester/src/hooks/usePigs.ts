import { getPigs } from "../api/pig/pig.requests";
import { getPlaces } from "../api/pig-place/pig-place.requests";
import type { Pig } from "../api/pig/pig.dto";
import { useLoad } from "./useLoad";

async function loadCatalog() {
  const [pigs, places] = await Promise.all([getPigs(), getPlaces()]);
  return { pigs, places };
}
export function usePigs() {
  const { data, error, retry, setData } = useLoad(loadCatalog);
  function update(pig: Pig, remove: boolean) {
    if (!data) return;
    const { pigs, places } = data;
    if (remove) {
      setData({ places, pigs: pigs.filter((item) => item.id !== pig.id) });
      return;
    }
    const next = [...pigs];
    const index = next.findIndex((item) => item.id === pig.id);
    if (index === -1) next.unshift(pig);
    else next[index] = pig;
    setData({ places, pigs: next });
  }
  return { data, error, retry, update };
}
