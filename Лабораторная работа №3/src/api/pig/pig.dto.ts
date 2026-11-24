export type PigAppearanceDto = {
  color: string;
  distinctiveMark: string;
};

export type CreatePigDto = {
  name: string;
  ageMonths: number;
  weightKg: number;
  description: string;
  appearance: PigAppearanceDto;
};

export type PigDto = CreatePigDto & {
  id: string;
};

export type UpdatePigDto = Partial<CreatePigDto>;
