import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFavorite } from "../redux/favoritesSlice";

export default function StudentCard({ student }) {
  const dispatch = useDispatch();

  return (
    <div className="card">
      <img src={student.image} />
      <h3>{student.firstName} {student.lastName}</h3>
      <p>{student.email}</p>
      <p>{student.address.country}</p>

      <Link to={`/students/${student.id}`}>
        <button className="back-btn">View Profile</button>
      </Link>

      <button className="add-fav-btn" onClick={() => dispatch(addFavorite(student))}>
        Add to Favorites
      </button>
    </div>
  );
}
