
interface Props {
  search: string;
  setSearch: (value: string) => void;
  onSearch: () => void;
}

const SearchForm = ({ search, setSearch, onSearch }: Props) => {
  return (
    <form
      className="search-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Введіть назву фільму..."
      />

      <button type="submit">
        Пошук
      </button>
    </form>
  );
};

export default SearchForm;
