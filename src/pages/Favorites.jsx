import { useSelector, useDispatch } from "react-redux";
import { removeFavorite, clearFavorites } from "../redux/favoritesSlice";

export default function Favorites() {
  const favs = useSelector((state) => state.favorites.favorites);
  const dispatch = useDispatch();

  if (favs.length === 0)
    return <h2>No Favorites Added</h2>;

  return (
    <div>
      <button className="clear-all-btn" onClick={() => dispatch(clearFavorites())}>Clear All</button>

      {favs.map(s => (
        <div key={s.id} className="fav-card">
          <h3>{s.firstName} {s.lastName}</h3>
          <button className="remove-btn" onClick={() => dispatch(removeFavorite(s.id))}>Remove</button>
        </div>
      ))}
    </div>
  );
}
