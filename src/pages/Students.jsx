import { useEffect, useState } from "react";
import StudentCard from "../components/StudentCard";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then(res => res.json())
      .then(data => {
        setStudents(data.users);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load students");
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;
  if (students.length === 0) return <h2>No Students Found</h2>;

  return (
    <div className="student-grid">
      {students.map(s => (
        <StudentCard key={s.id} student={s} />
      ))}
    </div>
  );
}
