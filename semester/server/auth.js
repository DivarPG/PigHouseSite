import "dotenv/config";
import { randomBytes } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { Router } from "express";
import { z } from "zod";

export const db = new PrismaClient();
export const auth = Router();
const secret = process.env.JWT_SECRET || randomBytes(32);
const cookie = { httpOnly: true, sameSite: "strict", path: "/api" };
const profile = { id: true, email: true, role: true };
const credentials = z.strictObject({
  email: z.string().trim().toLowerCase().max(254).email(),
  password: z
    .string()
    .min(8)
    .refine((value) => Buffer.byteLength(value) <= 72),
});

function signIn(res, user, status = 200) {
  const token = jwt.sign({ sub: user.id }, secret, { expiresIn: "8h" });
  res
    .cookie("session", token, { ...cookie, maxAge: 28800000 })
    .status(status)
    .json({ id: user.id, email: user.email, role: user.role });
}
auth.post("/logout", (_, res) =>
  res.clearCookie("session", cookie).sendStatus(204),
);
auth.post(["/register", "/login"], async (req, res) => {
  const parsed = credentials.safeParse(req.body);
  if (!parsed.success)
    return res
      .status(400)
      .json({ error: "Проверьте почту и пароль (от 8 символов до 72 байт)" });
  const { email, password } = parsed.data;
  if (req.path === "/register") {
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await db.user.create({
      data: { email, passwordHash },
      select: profile,
    });
    return signIn(res, user, 201);
  }
  const user = await db.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash)))
    return res.status(401).json({ error: "Неверная почта или пароль" });
  signIn(res, user);
});
export async function protect(req, res, next) {
  let id;
  try {
    id = jwt.verify(req.cookies.session, secret, { algorithms: ["HS256"] }).sub;
  } catch {
    return res.status(401).json({ error: "Войдите в аккаунт" });
  }
  req.user = await db.user.findUnique({ where: { id }, select: profile });
  if (!req.user) return res.status(401).json({ error: "Аккаунт не найден" });
  next();
}
auth.get("/me", protect, (req, res) => res.json(req.user));
