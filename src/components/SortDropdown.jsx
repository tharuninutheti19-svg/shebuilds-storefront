export default function SortDropdown({ value, onChange }) {
  return (
    <select aria-label="Sort by price" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Default order</option>
      <option value="asc">Price: low to high</option>
      <option value="desc">Price: high to low</option>
    </select>
  );
}
