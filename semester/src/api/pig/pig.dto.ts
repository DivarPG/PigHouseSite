export type Pig = {
  id: string;
  name: string;
  color: string;
  userId: string;
  placeId: string | null;
  place: { name: string } | null;
  distinctiveMark: string;
  ageMonths: number;
  weightKg: number;
  description: string;
  owner: { email: string };
};
export type PigInput = Omit<Pig, "id" | "userId" | "owner" | "place">;
