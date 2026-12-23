import "./Buttons.css";
interface DeleteButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export const DeleteButton = (props: DeleteButtonProps) => {
  return (
    <button
      type="button"
      className="btn btn-icon btn-danger"
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label="Удалить хрюшу"
      title="Удалить"
    >
      <span className="material-symbols-outlined" aria-hidden="true">
        delete
      </span>
    </button>
  );
};
