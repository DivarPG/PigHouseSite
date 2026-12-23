import type { PigDto } from "../pig/pig.dto.ts";

export type CreatePigPlaceDto = {
  name: string;
  description: string;
};

export type PigPlaceDto = CreatePigPlaceDto & {
  id: string;
  pigs: PigDto[];
};

export type UpdatePigPlaceDto = Partial<CreatePigPlaceDto>;
