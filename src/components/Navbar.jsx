import { NavLink } from "react-router-dom";

export default function Navbar({ theme, setTheme }) {
  return (
    <nav className="navbar">
      <h2>Student Dashboard</h2>

      <div className="links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/students">Students</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>

      <button
        className="theme-toggle-btn"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </nav>
  );
}
