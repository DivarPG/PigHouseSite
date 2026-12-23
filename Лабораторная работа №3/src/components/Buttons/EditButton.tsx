import "./Buttons.css";
import { Link } from "react-router";

interface EditButtonProps {
  id: string;
}

export const EditButton = (props: EditButtonProps) => {
  return (
    <Link
      to={`/pigs/${props.id}/edit`}
      className="btn btn-icon"
      aria-label="Редактировать хрюшу"
      title="Редактировать"
    >
      <span className="material-symbols-outlined" aria-hidden="true">
        edit
      </span>
    </Link>
  );
};
