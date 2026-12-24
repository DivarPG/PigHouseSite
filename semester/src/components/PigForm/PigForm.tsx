import { FormDialog } from "../FormDialog/FormDialog";
import type { Pig } from "../../api/pig/pig.dto";
import type { Place } from "../../api/pig-place/pig-place.dto";
import { savePig, deletePig } from "../../api/pig/pig.requests";
export type Action = { mode: "add" } | { mode: "edit" | "delete"; pig: Pig };

export function PigForm({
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
  if (action.mode === "delete") {
    const { pig } = action;
    return (
      <FormDialog
        title="Удалить карточку?"
        deleting
        onSubmit={async () => {
          await deletePig(pig.id);
          update(pig, true);
        }}
        onClose={close}
      >
        <p>Карточка «{pig.name}» будет удалена навсегда.</p>
      </FormDialog>
    );
  }
  const pig = action.mode === "edit" ? action.pig : undefined;
  async function submit(data: FormData) {
    const description = String(data.get("description")).trim();
    if (!description) throw Error("Добавьте описание хрюши");
    const saved = await savePig(
      {
        description,
        name: String(data.get("name")).trim(),
        color: String(data.get("color")).trim(),
        distinctiveMark: String(data.get("distinctiveMark")).trim(),
        placeId: String(data.get("placeId") || "") || null,
        ageMonths: Number(data.get("ageMonths")),
        weightKg: Number(data.get("weightKg")),
      },
      pig?.id,
    );
    update(saved, false);
  }
  return (
    <FormDialog
      title={pig ? "Редактирование" : "Новая хрюша"}
      onSubmit={submit}
      onClose={close}
    >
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
        <select name="placeId" defaultValue={pig?.placeId ?? placeId ?? ""}>
          <option value="">Без домика</option>
          {places
            .filter((place) => !pig || place.userId === pig.userId)
            .map((place) => (
              <option key={place.id} value={place.id}>
                {place.name}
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
    </FormDialog>
  );
}
