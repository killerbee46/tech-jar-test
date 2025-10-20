export default function SortMenu({ sortBy, setSortBy }:any) {
  return (
    <select
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
      className="border p-2 rounded"
    >
      <option value="date">Sort by Date</option>
      <option value="title">Sort by Title</option>
    </select>
  );
}
