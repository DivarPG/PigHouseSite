import { useState } from "react";
import { Link, useNavigate, useParams, useMatch } from "react-router-dom";
import { getPlaces, deletePlace } from "../api/pig-place/pig-place.requests";
import type { Place } from "../api/pig-place/pig-place.dto";
import { useLoad } from "../hooks/useLoad";
import { PigPlace } from "../components/PigPlace/PigPlace";
import { PigPlaceForm } from "../components/PigPlaceForm/PigPlaceForm";
import { FormDialog } from "../components/FormDialog/FormDialog";
export function PlacesCatalogPage() {
  const { placeId } = useParams();
  const navigate = useNavigate();
  const creating = useMatch("/places/new");
  const { data: places, error, retry, setData } = useLoad(getPlaces);
  const [remove, setRemove] = useState<Place>();
  const edit = places?.find((place) => place.id === placeId);
  function saved(item: Place) {
    if (!places) return;
    setData(
      edit
        ? places.map((place) => (place.id === item.id ? item : place))
        : [...places, item],
    );
  }
  return (
    <main className="container catalog section">
      <h1>Домики хрюш</h1>
      <div className="catalog-actions">
        <Link className="btn" to="/places/new">
          Добавить домик
        </Link>
      </div>
      {error && (
        <div role="alert">
          {error}
          <button onClick={retry}>Повторить загрузку</button>
        </div>
      )}
      {!places && !error && <p>Загрузка…</p>}
      {places?.length === 0 && <p className="empty">Пока нет домиков</p>}
      {places && placeId && !edit && <p role="alert">Домик не найден</p>}
      <div className="grid">
        {places?.map((place) => (
          <PigPlace
            key={place.id}
            place={place}
            onDelete={() => setRemove(place)}
          />
        ))}
      </div>
      {places && (creating || edit) && (
        <PigPlaceForm
          key={placeId ?? "new"}
          place={edit}
          onSaved={saved}
          onClose={() => navigate("/places", { replace: true })}
        />
      )}
      {places && remove && (
        <FormDialog
          title="Удалить домик?"
          deleting
          onClose={() => setRemove(undefined)}
          onSubmit={async () => {
            await deletePlace(remove.id);
            setData(places.filter((place) => place.id !== remove.id));
          }}
        >
          <p>
            Домик «{remove.name}» и все его хрюши будут удалены навсегда.
            Количество хрюш — {remove._count.pigs}.
          </p>
        </FormDialog>
      )}
    </main>
  );
}
