import type { Place } from "./api/pig-place/pig-place.dto";
import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";
import { api } from "./api/api";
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
export type Action = { mode: "add" } | { mode: "edit" | "delete"; pig: Pig };

export function Editor({
  action,
  places,
  placeId,
  close,
  update,
}: {
  action: Action;
  places: Place[];
  placeId?: string;
  close: () => void;
  update: (item: Pig, remove: boolean) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pig = action.mode === "add" ? undefined : action.pig;
  const remove = action.mode === "delete";
  return (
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
              ? "Удалить карточку?"
              : pig
                ? "Редактирование"
                : "Новая хрюша"}
          </Dialog.Title>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const values = Object.fromEntries(new FormData(e.currentTarget));
              if (!remove && !String(values.description).trim()) {
                setError("Добавьте описание хрюши");
                return;
              }
              setError("");
              setBusy(true);
              try {
                if (remove && pig) {
                  await api("pigs/" + pig.id, "DELETE");
                  update(pig, true);
                } else {
                  const item = await api<Pig>(
                    pig ? "pigs/" + pig.id : "pigs",
                    pig ? "PUT" : "POST",
                    {
                      ...values,
                      placeId: values.placeId || null,
                      ageMonths: Number(values.ageMonths),
                      weightKg: Number(values.weightKg),
                    },
                  );
                  update(item, false);
                }
                close();
              } catch (err) {
                setError((err as Error).message);
                setBusy(false);
              }
            }}
          >
            {remove ? (
              <p>Карточка «{pig?.name}» будет удалена навсегда.</p>
            ) : (
              <>
                <label>
                  Кличка
                  <input
                    name="name"
                    required
                    pattern=".*\S.*"
                    maxLength={60}
                    defaultValue={pig?.name}
                  />
                </label>
                <label>
                  Окрас
                  <input
                    name="color"
                    required
                    pattern=".*\S.*"
                    maxLength={60}
                    defaultValue={pig?.color}
                  />
                </label>
                <div className="row">
                  <label>
                    Возраст, мес.
                    <input
                      name="ageMonths"
                      type="number"
                      required
                      min={0}
                      max={360}
                      defaultValue={pig?.ageMonths}
                    />
                  </label>
                  <label>
                    Вес, кг
                    <input
                      name="weightKg"
                      type="number"
                      min={0.1}
                      max={1000}
                      step="any"
                      required
                      defaultValue={pig?.weightKg}
                    />
                  </label>
                </div>
                <label>
                  Особая примета
                  <input
                    name="distinctiveMark"
                    maxLength={120}
                    defaultValue={pig?.distinctiveMark}
                  />
                </label>
                <label>
                  Домик
                  <select
                    name="placeId"
                    defaultValue={pig?.placeId ?? placeId ?? ""}
                  >
                    <option value="">Без домика</option>
                    {places
                      .filter((x) => !pig || x.userId === pig.userId)
                      .map((x) => (
                        <option key={x.id} value={x.id}>
                          {x.name}
                        </option>
                      ))}
                  </select>
                </label>
                <label>
                  Описание
                  <textarea
                    name="description"
                    rows={3}
                    maxLength={500}
                    required
                    defaultValue={pig?.description}
                  />
                </label>
              </>
            )}
            {error && <p role="alert">{error}</p>}
            <footer>
              <Dialog.Close disabled={busy} type="button">
                Отменить
              </Dialog.Close>
              <button disabled={busy} className="primary">
                {busy ? "Подождите…" : remove ? "Удалить" : "Сохранить"}
              </button>
            </footer>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
