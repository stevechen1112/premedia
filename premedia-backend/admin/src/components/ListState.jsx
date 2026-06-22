export default function ListState({ loading, error, empty, emptyMessage = '尚無資料' }) {
  if (loading) return <p className="muted">載入中...</p>;
  if (error) return <div className="error">{error}</div>;
  if (empty) return <p className="muted">{emptyMessage}</p>;
  return null;
}
