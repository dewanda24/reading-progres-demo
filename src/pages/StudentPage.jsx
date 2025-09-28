import React, { useState } from "react";
import { books } from "../data/books";
import { bookContents } from "../data/bookContents";
import { setServerData } from "../data/server";
import "../App.css";

function StudentPage() {
  const [progress, setProgress] = useState(
    JSON.parse(localStorage.getItem("progress")) || []
  );
  const [selectedBook, setSelectedBook] = useState(null);

  const studentName = "Siswa A";
  const studentClass = "Kelas 10 IPA";

  const handleFinishChapter = (bookId) => {
    let updated = [...progress];
    let existing = updated.find((p) => p.bookId === bookId);
    if (existing) {
      existing.chapter = Math.min(
        existing.chapter + 1,
        books.find((b) => b.id === bookId).chapters
      );
    } else {
      updated.push({ student: studentName, bookId, chapter: 1 });
    }
    setProgress(updated);
    localStorage.setItem("progress", JSON.stringify(updated));
  };

  const handleSync = () => {
    setServerData([...progress]);
    alert("✅ Progres berhasil disinkron ke server!");
  };

  const handleClear = () => {
    setProgress([]);
    localStorage.removeItem("progress");
    setServerData([]);
    alert("🗑️ Data progres sudah dihapus, mulai ulang dari awal!");
  };

  const openBook = (book) => setSelectedBook(book);
  const closeBook = () => setSelectedBook(null);
  const finishChapterFromModal = () => handleFinishChapter(selectedBook.id);

  return (
    <div className="container">
      {/* Profil siswa */}
      <div className="profile-card">
        <h1>👨‍🎓 Halo, {studentName}</h1>
        <p>{studentClass}</p>
      </div>

      <h2>📚 Daftar Buku</h2>
      <div className="book-grid">
        {books.map((book) => {
          const prog = progress.find((p) => p.bookId === book.id)?.chapter || 0;
          const percent = Math.round((prog / book.chapters) * 100);

          return (
            <div key={book.id} className="book-card">
              <div className="book-cover">📘</div>
              <div className="book-info">
                <div>
                  <h3>{book.title}</h3>
                  <p className="book-desc">
                    Buku ini berisi {book.chapters} bab pembelajaran yang
                    menarik.
                  </p>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                  <p>
                    Progres: {prog} / {book.chapters} bab ({percent}%)
                  </p>
                </div>
                <div className="book-actions">
                  <button
                    onClick={() => openBook(book)}
                    className="btn btn-green"
                  >
                    📖 Baca Buku
                  </button>
                  <button
                    onClick={() => handleFinishChapter(book.id)}
                    className="btn btn-blue"
                  >
                    ✅ Selesai 1 Bab
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tombol bawah */}
      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        <button onClick={handleSync} className="btn btn-green">
          🔄 Sinkronisasi ke Server
        </button>
        <button
          onClick={handleClear}
          className="btn"
          style={{ background: "#dc2626" }}
        >
          🗑️ Clear Data
        </button>
      </div>

      {/* Modal baca buku */}
      {selectedBook && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{selectedBook.title}</h2>
            <p>
              {bookContents[selectedBook.id][
                (progress.find((p) => p.bookId === selectedBook.id)?.chapter ||
                  0) + 1
              ] || "📘 Semua bab sudah selesai!"}
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={finishChapterFromModal} className="btn btn-blue">
                ✅ Selesai Bab Ini
              </button>
              <button
                onClick={closeBook}
                className="btn"
                style={{ background: "#6b7280" }}
              >
                ❌ Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentPage;
