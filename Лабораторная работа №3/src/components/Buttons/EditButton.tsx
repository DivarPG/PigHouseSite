import "./Buttons.css";
import { Link } from "react-router";

export interface EditButtonProps {
  to: string;
}

export const EditButton = (props: EditButtonProps) => {
  return (
    <Link
      to={props.to}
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
