import { ZodError } from "zod";
export function requireJson(req, res, next) {
  res.set("Cache-Control", "no-store");
  if (["POST", "PUT"].includes(req.method) && !req.is("application/json")) {
    return res.status(415).json({ error: "Ожидается JSON" });
  }
  next();
}
export function handleError(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error instanceof ZodError || error.status === 400)
    return res.status(400).json({ error: "Проверьте введённые данные" });
  if (error.status === 413)
    return res.status(413).json({ error: "Размер запроса превышает 16 КБ" });
  if (error.status === 415)
    return res.status(415).json({ error: "Неподдерживаемый формат запроса" });
  if (error.code === "P2025")
    return res.status(404).json({ error: "Запись не найдена" });
  if (error.code === "P2002")
    return res.status(409).json({ error: "Почта уже зарегистрирована" });
  if (error.code === "P2003")
    return res
      .status(409)
      .json({ error: "Связанная запись больше не существует" });
  console.error(error);
  res.status(500).json({ error: "Ошибка сервера" });
}
