import * as Dialog from "@radix-ui/react-dialog";
import { useState, type ReactNode, type FormEvent } from "react";
interface Props {
  title: string;
  children: ReactNode;
  onSubmit: (data: FormData) => Promise<void>;
  onClose: () => void;
  deleting?: boolean;
}
export function FormDialog({
  title,
  children,
  onSubmit,
  onClose,
  deleting = false,
}: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await onSubmit(new FormData(event.currentTarget));
      onClose();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Ошибка сохранения");
      setBusy(false);
    }
  }
  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open && !busy) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="shade" />
        <Dialog.Content className="modal" aria-describedby={undefined}>
          <Dialog.Title>{title}</Dialog.Title>
          <form onSubmit={submit}>
            {children}
            {error && <p role="alert">{error}</p>}
            <footer>
              <Dialog.Close disabled={busy} type="button">
                Отменить
              </Dialog.Close>
              <button disabled={busy} className="primary">
                {busy ? "Подождите…" : deleting ? "Удалить" : "Сохранить"}
              </button>
            </footer>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
