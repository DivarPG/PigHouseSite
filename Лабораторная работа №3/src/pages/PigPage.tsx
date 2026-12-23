import { useNavigate, useParams } from "react-router";
import { usePigs } from "../hooks/usePigs.ts";
import { useEffect, useState } from "react";
import { Header } from "../components/Header/Header.tsx";
import { Footer } from "../components/Footer/Footer.tsx";
import { PigCard } from "../components/PigCard/PigCard.tsx";
import { EditButton } from "../components/Buttons/EditButton.tsx";
import { DeleteButton } from "../components/Buttons/DeleteButton.tsx";
import { DeletePigDialog } from "../components/DeletePigDialog/DeletePigDialog.tsx";
import { paths } from "../utils/Routes.ts";

export const PigPage = () => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const navigate = useNavigate();
  const { placeId, pigId } = useParams<{ placeId: string; pigId: string }>();
  const { pig, isLoading, error, loadPig, removePig } = usePigs();

  useEffect(() => {
    if (placeId === undefined || pigId === undefined) return;
    void loadPig(placeId, pigId);
  }, [placeId, pigId, loadPig]);

  const handleDelete = async () => {
    if (pig === null || placeId === undefined || isDeleting) return;
    setIsDeleting(true);
    setDeleteError("");
    try {
      await removePig(placeId, pig.id);
      navigate(paths.place(placeId), { replace: true });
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
          ) : pig && placeId ? (
            <>
              <h1>{pig.name}</h1>
              <PigCard
                pig={pig}
                placeId={placeId}
                isDetails
                actions={
                  <>
                    <EditButton to={paths.pigEdit(placeId, pig.id)} />
                    <DeleteButton
                      disabled={isDeleting}
                      onClick={() => {
                        setDeleteError("");
                        setIsDeleteDialogOpen(true);
                      }}
                    />
                  </>
                }
              />
              {isDeleteDialogOpen && (
                <DeletePigDialog
                  key={`${placeId}/${pig.id}`}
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
