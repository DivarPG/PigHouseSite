import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "../db.js";
import { startSession, endSession, protect } from "../sessions.js";
export const auth = Router();
const credentials = z.strictObject({
  email: z.string().trim().toLowerCase().max(254).email(),
  password: z
    .string()
    .min(8)
    .refine((value) => Buffer.byteLength(value) <= 72),
});

function validateCredentials(req, res, next) {
  const parsed = credentials.safeParse(req.body);
  if (!parsed.success)
    return res
      .status(400)
      .json({ error: "Проверьте почту и пароль (от 8 символов до 72 байт)" });

  req.credentials = parsed.data;
  next();
}
auth.post("/register", validateCredentials, async (req, res) => {
  const { email, password } = req.credentials;
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await db.user.create({
    data: { email, passwordHash },
    select: { id: true, email: true, role: true },
  });
  await startSession(res, user, 201);
});
auth.post("/login", validateCredentials, async (req, res) => {
  const { email, password } = req.credentials;
  const user = await db.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash)))
    return res.status(401).json({ error: "Неверная почта или пароль" });

  await startSession(res, user);
});
auth.post("/logout", endSession);
auth.get("/me", protect, (req, res) => res.json(req.user));
