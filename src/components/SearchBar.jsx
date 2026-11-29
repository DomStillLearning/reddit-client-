function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search"
        aria-label="Search posts"
      />
      <span aria-hidden="true">🔍</span>
    </div>
  );
}

export default SearchBar;