import { FormDialog } from "../FormDialog/FormDialog";
import type { Place } from "../../api/pig-place/pig-place.dto";
import { savePlace } from "../../api/pig-place/pig-place.requests";
interface Props {
  place?: Place;
  onClose: () => void;
  onSaved: (item: Place) => void;
}
export function PigPlaceForm({ place, onClose, onSaved }: Props) {
  async function submit(data: FormData) {
    const name = String(data.get("name")).trim();
    const description = String(data.get("description")).trim();
    if (!name || !description) throw Error("Введите название и описание");
    onSaved(await savePlace({ name, description }, place?.id));
  }
  return (
    <FormDialog
      title={place ? "Редактирование домика" : "Новый домик"}
      onSubmit={submit}
      onClose={onClose}
    >
      <label>
        Название
        <input name="name" required maxLength={60} defaultValue={place?.name} />
      </label>
      <label>
        Описание
        <textarea
          name="description"
          required
          maxLength={500}
          defaultValue={place?.description}
        />
      </label>
    </FormDialog>
  );
}
