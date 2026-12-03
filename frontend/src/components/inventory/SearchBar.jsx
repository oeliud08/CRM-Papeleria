const SearchBar = ({ value, onChange }) => {
  return (
    <input
      className="search-input"
      type="text"
      placeholder="Buscar por nombre o código…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};

export default SearchBar;
