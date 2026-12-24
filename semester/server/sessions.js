import { db } from "./db.js";
import { randomBytes } from "node:crypto";
import jwt from "jsonwebtoken";
const sessionSeconds = 8 * 60 * 60;
const secret = process.env.JWT_SECRET || randomBytes(32);
const cookie = { httpOnly: true, sameSite: "strict", path: "/api" };
const profile = { id: true, email: true, role: true };

export async function startSession(res, user, status = 200) {
  await db.session.deleteMany({ where: { expiresAt: { lte: new Date() } } });
  const expiresAt = new Date(Date.now() + sessionSeconds * 1000);
  const session = await db.session.create({
    data: { userId: user.id, expiresAt },
  });
  const token = jwt.sign({ sub: user.id, jti: session.id }, secret, {
    expiresIn: sessionSeconds,
  });
  res
    .cookie("session", token, { ...cookie, maxAge: sessionSeconds * 1000 })
    .status(status)
    .json({ id: user.id, email: user.email, role: user.role });
}
function readToken(req) {
  try {
    const value = jwt.verify(req.cookies.session, secret, {
      algorithms: ["HS256"],
    });
    if (typeof value.sub === "string" && typeof value.jti === "string")
      return value;
  } catch {
    return null;
  }
}

export async function endSession(req, res) {
  const token = readToken(req);
  if (token)
    await db.session.deleteMany({
      where: { id: token.jti, userId: token.sub },
    });
  res.clearCookie("session", cookie).sendStatus(204);
}
export async function protect(req, res, next) {
  const token = readToken(req);
  if (!token) return res.status(401).json({ error: "Войдите в аккаунт" });
  const session = await db.session.findUnique({
    where: { id: token.jti, userId: token.sub, expiresAt: { gt: new Date() } },
    select: { user: { select: profile } },
  });
  if (!session) return res.status(401).json({ error: "Сеанс завершён" });
  req.user = session.user;
  next();
}
