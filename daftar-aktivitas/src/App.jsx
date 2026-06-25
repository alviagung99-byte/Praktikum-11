// App.jsx - Parent component utama aplikasi
// Mengelola state dan mengirim data ke child component melalui props

import { useState } from "react";
import ActivityList from "./components/ActivityList";

function App() {
  // State untuk menyimpan daftar aktivitas (array of objects)
  const [activities, setActivities] = useState([
    { id: 1, text: "Belajar React" },
    { id: 2, text: "Mengerjakan Praktikum" },
    { id: 3, text: "Review Materi" },
  ]);

  // State untuk menyimpan nilai input teks
  const [inputValue, setInputValue] = useState("");

  // Handler: menambahkan aktivitas baru ke dalam list
  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return; // abaikan jika input kosong

    const newActivity = {
      id: Date.now(), // id unik berdasarkan timestamp
      text: trimmed,
    };

    setActivities([...activities, newActivity]);
    setInputValue(""); // reset input setelah ditambahkan
  };

  // Handler: menghapus aktivitas berdasarkan id
  const handleDelete = (id) => {
    setActivities(activities.filter((item) => item.id !== id));
  };

  // Handler: submit dengan tombol Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📋 Daftar Aktivitas Mahasiswa</h1>
        <p className="subtitle">Kelola aktivitas harianmu dengan mudah</p>
      </header>

      <main className="app-main">
        {/* Form tambah aktivitas */}
        <section className="add-section">
          <h2>Tambah Aktivitas</h2>
          <div className="input-group">
            <input
              type="text"
              placeholder="Masukkan nama aktivitas..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className="activity-input"
            />
            <button onClick={handleAdd} className="btn-add">
              Tambah
            </button>
          </div>
        </section>

        {/* Daftar aktivitas */}
        <section className="list-section">
          <h2>
            Daftar Aktivitas{" "}
            {activities.length > 0 && (
              <span className="count-badge">{activities.length}</span>
            )}
          </h2>

          {/* ActivityList menerima data dari App melalui props */}
          <ActivityList items={activities} onDelete={handleDelete} />
        </section>
      </main>
    </div>
  );
}

export default App;
