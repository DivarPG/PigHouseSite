import { api } from "../api";
export type User = { id: string; email: string; role: "USER" | "ADMIN" };

export function authenticate(register: boolean, credentials: FormData) {
  return api<User>(
    register ? "auth/register" : "auth/login",
    "POST",
    Object.fromEntries(credentials),
  );
}
export const getSession = () => api<User | null>("auth/me");
export const logout = () => api<void>("auth/logout", "POST", {});
