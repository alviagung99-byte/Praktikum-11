// ActivityItem.jsx - Child component untuk menampilkan satu item aktivitas
// Menerima data dari parent (App) melalui props

function ActivityItem({ id, text, onDelete }) {
  return (
    <li className="activity-item">
      <span className="activity-text">{text}</span>
      <button
        className="btn-delete"
        onClick={() => onDelete(id)}
        aria-label={`Hapus aktivitas: ${text}`}
      >
        Hapus
      </button>
    </li>
  );
}

export default ActivityItem;
