import { useNavigate } from "react-router-dom";

function MovieCard({ title, year, image, rating, genre, movie }) {
  const navigate = useNavigate();

  return (
    <div className="movie-card">
      <img src={image} alt={title} />

      <h2>{title}</h2>
      <p>Year: {year}</p>
      <p>⭐ Rating: {rating}</p>
      <p>🎭 Genre: {genre}</p>

      <button onClick={() => navigate("/movie-details", { state: movie })}>
        View Details
      </button>
    </div>
  );
}

export default MovieCard;