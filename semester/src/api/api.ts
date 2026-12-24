export async function api<T>(
  path: string,
  method = "GET",
  body?: unknown,
): Promise<T> {
  const res = await fetch("/api/" + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  }).catch(() => {
    throw Error("Нет связи с сервером. Повторите попытку.");
  });
  if (res.status === 204) return undefined as T;
  if (res.status === 401 && !path.startsWith("auth/"))
    window.dispatchEvent(new Event("expired"));
  if (res.status === 401 && path === "auth/me") return null as T;
  const data = await res.json().catch(() => {
    throw Error("Сервер вернул неверный ответ");
  });
  if (!res.ok) throw Error(data.error);
  return data;
}
