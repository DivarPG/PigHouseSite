import "../components/Buttons/Buttons.css";
import "./PigCatalogPage.css";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { PigCard } from "../components/PigCard/PigCard.tsx";
import { Header } from "../components/Header/Header.tsx";
import { Footer } from "../components/Footer/Footer.tsx";
import { DeleteDialog } from "../components/DeleteDialog/DeleteDialog.tsx";
import { usePlaces } from "../hooks/usePlaces.ts";
import { deletePlace } from "../api/pig-place/pig-place.requests.ts";
import { paths, routes } from "../utils/Routes.ts";

export const PigCatalogPage = () => {
  const { placeId } = useParams<{ placeId: string }>();
  const { place, isLoading, error, loadPlace } = usePlaces();
  const navigate = useNavigate();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    if (placeId !== undefined) void loadPlace(placeId);
  }, [placeId, loadPlace]);

  const handleDelete = async () => {
    if (!place || isDeleting) return;
    setIsDeleting(true);
    setDeleteError("");
    try {
      await deletePlace(place.id);
      navigate(routes.placesCatalogPage, { replace: true });
    } catch (error) {
      console.error("Ошибка удаления домика:", error);
      setDeleteError("Не удалось удалить домик. Попробуйте ещё раз.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Header />
      <main className="container">
        <section className="section">
          {isLoading ? (
            <p>Загрузка…</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : place ? (
            <>
              <h1>{place.name}</h1>
              <p className="pig-description">{place.description}</p>
              <div className="catalog-actions">
                <Link className="btn" to={paths.pigCreate(place.id)}>
                  Добавить хрюшу
                </Link>
                <Link className="btn" to={paths.placeEdit(place.id)}>
                  Редактировать домик
                </Link>
                <button
                  className="btn btn-danger"
                  type="button"
                  disabled={isDeleting}
                  onClick={() => {
                    setDeleteError("");
                    setIsDeleteDialogOpen(true);
                  }}
                >
                  Удалить домик
                </button>
              </div>
              {place.pigs.length === 0 ? (
                <p>В этом домике пока нет хрюш.</p>
              ) : (
                <div className="grid">
                  {place.pigs.map((pig) => (
                    <PigCard key={pig.id} pig={pig} placeId={place.id} />
                  ))}
                </div>
              )}
              {isDeleteDialogOpen && (
                <DeleteDialog
                  key={place.id}
                  description={
                    place.pigs.length > 0
                      ? `Домик «${place.name}» и все его хрюши (${place.pigs.length}) будут удалены. Отменить удаление нельзя.`
                      : `Домик «${place.name}» исчезнет из каталога. Отменить удаление нельзя.`
                  }
                  isDeleting={isDeleting}
                  error={deleteError}
                  onCancel={() => setIsDeleteDialogOpen(false)}
                  onConfirm={handleDelete}
                />
              )}
            </>
          ) : (
            <p>Домик не найден.</p>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
};
