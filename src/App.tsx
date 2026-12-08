import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import SearchForm from './components/SearchForm';
import MovieList from './components/MovieList';
import MovieDetails from './components/MovieDetails';
import { fetchMovies, fetchMovieId } from './api/filmsApi';
import './App.css';
import type { MovieType } from './types/Movie';


const App = () => {
  const [search, setSearch] = useState('');
  const [title, setTitle] = useState('');
  const [type, setType] = useState<MovieType>('movie');
  const [page, setPage] = useState(1);
  const [movieId, setMovieId] = useState('');

  const { data, isLoading, isError } = useQuery({
    queryKey: ['movies', title, page, type],
    queryFn: () => fetchMovies(title, page, type),
    enabled: !!title,
  });

  const { data: details, isLoading: detailsLoading } = useQuery({
    queryKey: ['movie', movieId],
    queryFn: () => fetchMovieId(movieId),
    enabled: !!movieId,
  });

  const handleSearch = () => {
    if (!search.trim()) return;

    setTitle(search.trim());
    setPage(1);
    setMovieId('');
  };
  const totalPages = data?.Search
    ? Math.ceil(Number(data.totalResults) / 10)
    : 0;

  return (
    <div className="main">
      <h1>Пошук фільмів</h1>

      <p>
        Знайдіть інформацію про улюблені фільми, серіали та епізоди.
      </p>

      <SearchForm
        search={search}
        setSearch={setSearch}
        onSearch={handleSearch}
      />

      <div className="type-selector">
        <label htmlFor="type">Тип контенту:</label>

        <select
          id="type"
          value={type}
          onChange={(e) => setType(e.target.value as MovieType)}
        >
          <option value="movie">Фільми</option>
          <option value="series">Серіали</option>
          <option value="episode">Епізоди</option>
        </select>
      </div>

      <div id="container">
        {isLoading && <p>Завантаження...</p>}

        {isError && <p>Помилка завантаження</p>}

        {data?.Response === 'False' && (
          <p>{data.Error || 'Фільми не знайдено'}</p>
        )}

        {data?.Search && (
          <MovieList
            movies={data.Search}
            onSelect={setMovieId}
          />
        )}

      </div>

      {data?.Search && (
        <div id="pagination">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Попередня
          </button>

          <span>{page} / {totalPages}</span>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            Наступна
          </button>
        </div>
      )}

      <div id="detailsContainer">
        {detailsLoading && <p>Завантаження інформації...</p>}

        {details && details.Response !== 'False' && (
          <MovieDetails movie={details} />
        )}

        {details?.Response === 'False' && (
          <p>{details.Error || 'Інформацію не знайдено'}</p>
        )}
      </div>
    </div>
  );
};

export default App;