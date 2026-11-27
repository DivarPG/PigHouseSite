import { useEffect, useId, useRef } from "react";
import "./DeletePigDialog.css";

interface DeletePigDialogProps {
  pigName: string;
  isDeleting: boolean;
  error: string;
  onCancel: () => void;
  onConfirm: () => Promise<void>;
}

export const DeletePigDialog = (props: DeletePigDialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();

    return () => {
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="pig-dialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      aria-busy={props.isDeleting}
      onCancel={(event) => {
        event.preventDefault();

        if (!props.isDeleting) {
          props.onCancel();
        }
      }}
    >
      <h2 id={titleId}>Удалить запись?</h2>

      <p id={descriptionId}>
        «{props.pigName}» исчезнет из каталога. Отменить удаление нельзя.
      </p>

      {props.error && (
        <p className="form-error" role="alert">
          {props.error}
        </p>
      )}

      <div className="catalog-actions pig-dialog-actions">
        <button
          className="btn btn-text"
          type="button"
          autoFocus
          disabled={props.isDeleting}
          onClick={props.onCancel}
        >
          Отмена
        </button>

        <button
          className="btn btn-danger"
          type="button"
          disabled={props.isDeleting}
          onClick={() => {
            void props.onConfirm();
          }}
        >
          {props.isDeleting ? "Удаление…" : "Удалить"}
        </button>
      </div>
    </dialog>
  );
};
