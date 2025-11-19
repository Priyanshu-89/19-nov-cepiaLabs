import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFavorite } from "../redux/favoritesSlice";

export default function StudentDetails() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then(res => res.json())
      .then(data => setStudent(data));
  }, [id]);

  if (!student) return <h2>Loading...</h2>;

  return (
    <div className="details-box">
      <img src={student.image} />
      <h1>{student.firstName} {student.lastName}</h1>
      <p>Email: {student.email}</p>
      <p>Age: {student.age}</p>
      <p>City: {student.address.city}</p>

      <button className="add-fav-btn" onClick={() => dispatch(addFavorite(student))}>Add to Favorites</button>

      <Link to="/students">
        <button className="back-btn">Back to Students</button>
      </Link>
    </div>
  );
}
