function Searchbar ({ value, onChange }) {
  return (
    <input 
      type="text"
      id="searchbar"
      className="projects-search"
      placeholder="Search by tags"
      value={value}
      onChange={onChange}
    />
  );
}

export default Searchbar;
