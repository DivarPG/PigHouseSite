import { z } from "zod";
export const credentials = z.strictObject({
  email: z.string().trim().toLowerCase().max(254).email(),
  password: z
    .string()
    .min(8)
    .refine((value) => Buffer.byteLength(value) <= 72),
});

const text = (max) => z.string().trim().min(1).max(max);

export const placeSchema = z.strictObject({
  name: text(60),
  description: text(500),
});
export const pigSchema = z.strictObject({
  distinctiveMark: z.string().trim().max(120).optional(),
  placeId: text(64).nullable().optional(),
  name: text(60),
  color: text(60),
  description: text(500),
  ageMonths: z.number().int().min(0).max(360),
  weightKg: z.number().min(0.1).max(1000),
});
