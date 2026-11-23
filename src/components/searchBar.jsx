
function SearchBar({ search, setSearch }) {
  return (
    <input
      type="search"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-input"
    />
  );
}

export default SearchBar;
