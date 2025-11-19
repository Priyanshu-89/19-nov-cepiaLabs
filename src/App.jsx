import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Navbar from "./components/Navbar";

import "./App.css";

export default function App() {
  const [theme, setTheme] = useState("light");

  return (
    <div className={`app-container ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<Students />} />
          <Route path="/students/:id" element={<StudentDetails />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}
