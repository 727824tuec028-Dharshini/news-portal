export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <input
      type="search"
      className="search-bar"
      value={value}
      placeholder={placeholder || "Search articles..."}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}