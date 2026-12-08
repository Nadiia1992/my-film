import type { Movie } from '../types/Movie';

const MovieList = ({
  movies,
  onSelect,
}: {
  movies: Movie[];
  onSelect: (id: string) => void;
}) => {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <div key={movie.imdbID} className="movie-item">
          <img src={movie.Poster} alt={movie.Title} />

          <h3>{movie.Title}</h3>
          <p>{movie.Year}</p>

          <button onClick={() => onSelect(movie.imdbID)}>
            Детальніше
          </button>
        </div>
      ))}
    </div>
  );
};

export default MovieList;