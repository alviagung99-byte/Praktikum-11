// ActivityList.jsx - Child component untuk menampilkan daftar aktivitas
// Menerima items dan onDelete dari parent (App) melalui props

import ActivityItem from "./ActivityItem";

function ActivityList({ items, onDelete }) {
  // Conditional rendering: jika daftar kosong tampilkan pesan
  if (items.length === 0) {
    return (
      <p className="empty-message">Belum ada aktivitas</p>
    );
  }

  // Rendering list menggunakan map()
  return (
    <ul className="activity-list">
      {items.map((item) => (
        <ActivityItem
          key={item.id}
          id={item.id}
          text={item.text}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default ActivityList;
