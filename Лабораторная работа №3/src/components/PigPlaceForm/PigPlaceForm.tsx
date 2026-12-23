import "../Buttons/Buttons.css";
import "../../styles/forms.css";
import "../../styles/panels.css";
import type { SubmitEvent } from "react";
import { Link } from "react-router";
import type { CreatePigPlaceDto } from "../../api/pig-place/pig-place.dto.ts";

interface PigPlaceFormProps {
  initialValues?: CreatePigPlaceDto;
  cancelUrl: string;
  onSubmit: (data: CreatePigPlaceDto) => Promise<void>;
  isSubmitting: boolean;
  error: string;
}

export const PigPlaceForm = (props: PigPlaceFormProps) => {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (props.isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const nameInput = form.elements.namedItem("name");
    if (nameInput instanceof HTMLInputElement) {
      nameInput.setCustomValidity(name ? "" : "Введите название домика.");
      if (!form.reportValidity()) return;
    }

    void props.onSubmit({
      name,
      description: String(formData.get("description") ?? "").trim(),
    });
  };

  return (
    <form className="pig-form pig-panel" onSubmit={handleSubmit}>
      <label>
        Название
        <input
          name="name"
          required
          maxLength={80}
          disabled={props.isSubmitting}
          defaultValue={props.initialValues?.name ?? ""}
          onInput={(event) => event.currentTarget.setCustomValidity("")}
        />
      </label>
      <label>
        Описание
        <textarea
          name="description"
          maxLength={1000}
          rows={4}
          disabled={props.isSubmitting}
          defaultValue={props.initialValues?.description ?? ""}
        />
      </label>
      {props.error && (
        <p className="form-error" role="alert">
          {props.error}
        </p>
      )}
      <div className="catalog-actions pig-form-actions">
        <Link to={props.cancelUrl}>Отмена</Link>
        <button className="btn" type="submit" disabled={props.isSubmitting}>
          {props.isSubmitting ? "Сохранение…" : "Сохранить"}
        </button>
      </div>
    </form>
  );
};
