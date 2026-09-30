import { useLocation } from "react-router-dom";

function MovieDetails() {
  const location = useLocation();
  const movie = location.state;

  return (
    <div>
      <img src={movie.Poster} alt={movie.Title} width="250" />

      <h1>{movie.Title}</h1>
      <p>Year: {movie.Year}</p>
      <p>⭐ Rating: {movie.imdbRating}</p>
      <p>🎭 Genre: {movie.Genre}</p>
      <p>🎬 Plot: {movie.Plot}</p>
    </div>
  );
}

export default MovieDetails;