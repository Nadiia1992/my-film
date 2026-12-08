import type { MovieResponse } from '../types/Movie';

const MovieDetails = ({ movie }: { movie: MovieResponse }) => {
  return (
    <div className="details">
      <h2>{movie.Title}</h2>

      <img src={movie.Poster} alt={movie.Title} />

      <p>Рік: {movie.Year}</p>
      <p>Рейтинг: {movie.imdbRating}</p>
      <p>Тривалість: {movie.Runtime}</p>
      <p>Режисер: {movie.Director}</p>
      <p>Актори: {movie.Actors}</p>
      <p>Опис: {movie.Plot}</p>
    </div>
  );
};

export default MovieDetails;