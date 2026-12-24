import { PigArt } from "../components/PigArt/PigArt";
import { useState } from "react";
import { useSession } from "../context/SessionProvider";
import { authenticate } from "../api/auth/auth.requests";
import { Link, useLocation } from "react-router-dom";
import { Mail, LockKeyhole, ArrowRight, Eye, EyeOff } from "lucide-react";

export function AuthPage({ register = false }) {
  const location = useLocation();
  const { setUser } = useSession();
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  return (
    <main className="container entry">
      <section className="hero">
        <PigArt className="hero__art" />
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            try {
              setUser(
                await authenticate(register, new FormData(e.currentTarget)),
              );
            } catch (err) {
              setError((err as Error).message);
              setBusy(false);
            }
          }}
        >
          <h1>{register ? "Регистрация" : "Вход в аккаунт"}</h1>
          <p>
            {register
              ? "Создайте свой каталог хрюш."
              : "Войдите, чтобы открыть свой каталог хрюш."}
          </p>
          <label>
            Электронная почта
            <span className="control">
              <Mail />
              <input
                autoComplete="email"
                placeholder="name@example.com"
                name="email"
                type="email"
                required
                maxLength={254}
              />
            </span>
          </label>
          <label htmlFor="password">Пароль</label>
          <span className="control">
            <LockKeyhole />
            <input
              id="password"
              autoComplete={register ? "new-password" : "current-password"}
              placeholder="Минимум 8 символов"
              name="password"
              type={show ? "text" : "password"}
              minLength={8}
              required
            />
            <button
              type="button"
              className="icon"
              aria-label={show ? "Скрыть пароль" : "Показать пароль"}
              onClick={() => setShow(!show)}
            >
              {show ? <EyeOff /> : <Eye />}
            </button>
          </span>
          {error && <p role="alert">{error}</p>}
          <button className="btn" disabled={busy}>
            {busy ? "Подождите…" : register ? "Создать аккаунт" : "Войти"}
            <ArrowRight />
          </button>
          <div className="account-link">
            {register ? "Уже есть аккаунт? " : "Нет аккаунта? "}
            <Link state={location.state} to={register ? "/login" : "/register"}>
              {register ? "Войти" : "Зарегистрироваться"}
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
