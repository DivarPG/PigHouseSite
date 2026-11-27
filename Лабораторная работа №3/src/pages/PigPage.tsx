import { useNavigate, useParams } from "react-router";
import { usePigs } from "../hooks/usePigs.ts";
import { useEffect, useState } from "react";
import { Header } from "../components/Header/Header.tsx";
import { Footer } from "../components/Footer/Footer.tsx";
import { PigCard } from "../components/PigCard/PigCard.tsx";
import { EditButton } from "../components/Buttons/EditButton.tsx";
import { DeleteButton } from "../components/Buttons/DeleteButton.tsx";
import { DeletePigDialog } from "../components/DeletePigDialog/DeletePigDialog.tsx";
import "../index.css";

export const PigPage = () => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { pig, isLoading, error, loadPig, removePig } = usePigs();

  useEffect(() => {
    if (id === undefined) return;
    loadPig(id);
  }, [id, loadPig]);

  const handleDelete = async () => {
    if (pig === null || isDeleting) return;

    setIsDeleting(true);
    setDeleteError("");

    try {
      await removePig(pig.id);
      navigate("/pigs", { replace: true });
    } catch (error) {
      console.error("Ошибка удаления хрюши:", error);
      setDeleteError("Не удалось удалить хрюшу.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Header />
      <main className="container">
        <section className="section pig-page">
          {isLoading ? (
            <p>Загрузка…</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : pig ? (
            <>
              <h1>{pig.name}</h1>

              <PigCard
                pig={pig}
                isDetails
                actions={
                  <>
                    <EditButton id={pig.id} />
                    <DeleteButton
                      onClick={() => {
                        setDeleteError("");
                        setIsDeleteDialogOpen(true);
                      }}
                      disabled={isDeleting}
                    />
                  </>
                }
              />
              {isDeleteDialogOpen && (
                <DeletePigDialog
                  pigName={pig.name}
                  isDeleting={isDeleting}
                  error={deleteError}
                  onCancel={() => setIsDeleteDialogOpen(false)}
                  onConfirm={handleDelete}
                />
              )}
            </>
          ) : (
            <p>Хрюша не найдена.</p>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
};
