import React, { useState } from "react";
import { books } from "../data/books";
import { getServerData } from "../data/server";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function TeacherPage() {
  const [data, setData] = useState(getServerData());

  const handleRefresh = () => {
    setData([...getServerData()]);
  };

  const chartData = data.map((p) => {
    const book = books.find((b) => b.id === p.bookId);
    return {
      name: `${p.student} - ${book.title}`,
      chapter: p.chapter,
      total: book.chapters,
    };
  });

  return (
    <div className="container">
      <h1>👩‍🏫 Halaman Guru</h1>
      <p>Lihat progres membaca siswa dari data yang sudah disinkron.</p>

      <button onClick={handleRefresh} className="btn btn-blue">
        🔄 Refresh Data
      </button>

      <h2>Tabel Progres</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Siswa</th>
            <th>Buku</th>
            <th>Bab Terakhir</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p, idx) => {
            const book = books.find((b) => b.id === p.bookId);
            return (
              <tr key={idx}>
                <td>{p.student}</td>
                <td>{book.title}</td>
                <td>
                  {p.chapter} / {book.chapters}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <h2>Grafik Progres</h2>
      <BarChart width={500} height={300} data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="chapter" fill="#82ca9d" />
      </BarChart>
    </div>
  );
}

export default TeacherPage;
