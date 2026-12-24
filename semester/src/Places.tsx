import { useEffect, useState } from "react";
import { Link, useLocation, useParams, useNavigate } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { api } from "./api/api";
import { useSession } from "./context/SessionProvider";
export type Place = {
  id: string;
  name: string;
  description: string;
  userId: string;
  owner: { email: string };
  _count: { pigs: number };
};
export function Places() {
  const { placeId } = useParams();
  const navigate = useNavigate();
  const { user } = useSession();
  const [places, setPlaces] = useState<Place[]>();
  const [remove, setRemove] = useState<Place>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api<Place[]>("places")
      .then(setPlaces)
      .catch((e) => setError(e.message));
  }, []);
  const edit = places?.find((p) => p.id === placeId);
  const form = useLocation().pathname.endsWith("/new") || !!placeId;
  const close = () => {
    setRemove(undefined);
    setError("");
    navigate("/places");
  };
  return (
    <main className="container catalog section">
      <h1>Домики хрюш</h1>
      <div className="catalog-actions">
        <Link className="btn" to="/places/new">
          Добавить домик
        </Link>
      </div>
      {!places && !error && <p>Загрузка…</p>}
      {error && (!places || (!remove && !form)) && <p role="alert">{error}</p>}
      {places?.length === 0 && <p className="empty">Пока нет домиков</p>}
      {places && placeId && !edit && <p role="alert">Домик не найден</p>}
      <div className="grid">
        {places?.map((p) => (
          <article className="card" key={p.id}>
            <h2>
              <Link to={"/places/" + p.id}>{p.name}</Link>
            </h2>
            <dl className="facts">
              <dt>Количество хрюш</dt>
              <dd>{p._count.pigs}</dd>
            </dl>
            <p>{p.description}</p>
            {user?.role === "ADMIN" && <small>{p.owner.email}</small>}
            <footer>
              <Link to={"/places/" + p.id + "/edit"}>Редактировать</Link>
              <button onClick={() => setRemove(p)}>Удалить</button>
            </footer>
          </article>
        ))}
      </div>
      {places && (remove || (form && (!placeId || edit))) && (
        <Dialog.Root
          open
          onOpenChange={(open) => {
            if (!open && !busy) close();
          }}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="shade" />
            <Dialog.Content className="modal" aria-describedby={undefined}>
              <Dialog.Title>
                {remove
                  ? "Удалить домик?"
                  : edit
                    ? "Редактирование домика"
                    : "Новый домик"}
              </Dialog.Title>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const values = Object.fromEntries(
                    new FormData(e.currentTarget),
                  );
                  setBusy(true);
                  try {
                    if (remove) {
                      await api("places/" + remove.id, "DELETE");
                      setPlaces(places.filter((p) => p.id !== remove.id));
                    } else {
                      const item = await api<Place>(
                        edit ? "places/" + edit.id : "places",
                        edit ? "PUT" : "POST",
                        values,
                      );
                      setPlaces(
                        edit
                          ? places.map((p) => (p.id === edit.id ? item : p))
                          : [...places, item],
                      );
                    }
                    close();
                  } catch (err) {
                    setError((err as Error).message);
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                {remove ? (
                  <p>
                    Домик «{remove.name}» и все его хрюши будут удалены
                    навсегда. Количество хрюш — {remove._count.pigs}.
                  </p>
                ) : (
                  <>
                    <label>
                      Название
                      <input
                        name="name"
                        required
                        maxLength={60}
                        defaultValue={edit?.name}
                      />
                    </label>
                    <label>
                      Описание
                      <textarea
                        name="description"
                        required
                        maxLength={500}
                        defaultValue={edit?.description}
                      />
                    </label>
                  </>
                )}
                {error && <p role="alert">{error}</p>}
                <footer>
                  <Dialog.Close type="button" disabled={busy}>
                    Отменить
                  </Dialog.Close>
                  <button className="btn" disabled={busy}>
                    {remove ? "Удалить" : "Сохранить"}
                  </button>
                </footer>
              </form>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </main>
  );
}
