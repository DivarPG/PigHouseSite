import { DeleteDialog } from "../DeleteDialog/DeleteDialog.tsx";

interface DeletePigDialogProps {
  pigName: string;
  isDeleting: boolean;
  error: string;
  onCancel: () => void;
  onConfirm: () => Promise<void>;
}

export const DeletePigDialog = (props: DeletePigDialogProps) => (
  <DeleteDialog
    description={`«${props.pigName}» исчезнет из каталога. Отменить удаление нельзя.`}
    isDeleting={props.isDeleting}
    error={props.error}
    onCancel={props.onCancel}
    onConfirm={props.onConfirm}
  />
);
