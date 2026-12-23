import "../Buttons/Buttons.css";
import "../../styles/forms.css";
import "../../styles/panels.css";
import { Link } from "react-router";
import type { SubmitEvent } from "react";
import type { CreatePigDto } from "../../api/pig/pig.dto.ts";
import "./PigForm.css";

interface PigFormProps {
  initialValues?: CreatePigDto;
  cancelUrl: string;
  onSubmit: (data: CreatePigDto) => Promise<void>;
  isSubmitting: boolean;
  error: string;
}

export const PigForm = (props: PigFormProps) => {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (props.isSubmitting) return;

    const formData = new FormData(event.currentTarget);

    const data: CreatePigDto = {
      name: String(formData.get("name") ?? "").trim(),
      ageMonths: Number(formData.get("ageMonths")),
      weightKg: Number(formData.get("weightKg")),
      description: String(formData.get("description") ?? "").trim(),
      appearance: {
        color: String(formData.get("color") ?? "").trim(),
        distinctiveMark: String(formData.get("distinctiveMark") ?? "").trim(),
      },
    };

    void props.onSubmit(data);
  };

  return (
    <form className="pig-form pig-panel" onSubmit={handleSubmit}>
      <fieldset disabled={props.isSubmitting}>
        <legend>Основное</legend>

        <div className="pig-form-fields">
          <label className="pig-field-wide">
            Имя
            <input
              name="name"
              required
              maxLength={60}
              defaultValue={props.initialValues?.name}
            />
          </label>

          <label>
            Возраст (в месяцах)
            <input
              name="ageMonths"
              type="number"
              required
              min={0}
              max={360}
              step={1}
              defaultValue={props.initialValues?.ageMonths}
            />
          </label>

          <label>
            Вес (кг)
            <input
              name="weightKg"
              type="number"
              required
              min={0.1}
              max={500}
              step="any"
              defaultValue={props.initialValues?.weightKg}
            />
          </label>
        </div>
      </fieldset>

      <fieldset disabled={props.isSubmitting}>
        <legend>Внешность</legend>

        <div className="pig-form-fields">
          <label>
            Окрас
            <input
              name="color"
              required
              maxLength={80}
              defaultValue={props.initialValues?.appearance.color}
            />
          </label>

          <label>
            Особая примета
            <input
              name="distinctiveMark"
              maxLength={160}
              defaultValue={props.initialValues?.appearance.distinctiveMark}
            />
          </label>
        </div>
      </fieldset>

      <label>
        Описание
        <textarea
          name="description"
          maxLength={1000}
          rows={4}
          disabled={props.isSubmitting}
          defaultValue={props.initialValues?.description}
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
