import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import StudentPage from "./pages/StudentPage";
import TeacherPage from "./pages/TeacherPage";
import "./App.css"; // ✅ CSS manual kita

export default function App() {
  return (
    <Router>
      <div className="container">
        <nav className="nav">
          <Link to="/" className="btn btn-blue">
            👨‍🎓 Halaman Siswa
          </Link>
          <Link to="/guru" className="btn btn-green">
            👩‍🏫 Halaman Guru
          </Link>
        </nav>
        <Routes>
          <Route path="/" element={<StudentPage />} />
          <Route path="/guru" element={<TeacherPage />} />
        </Routes>
      </div>
    </Router>
  );
}
