function SearchBar({
  keyword,
  setKeyword
}) {
  return (
    <input
      type="text"
      placeholder="Search by Name or Email"
      value={keyword}
      onChange={e =>
        setKeyword(
          e.target.value
        )
      }
      className="search-input"
    />
  );
}

export default SearchBar;