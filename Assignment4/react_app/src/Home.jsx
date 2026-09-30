import { useState } from "react";
import MovieCard from "./MovieCard";

function Home() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");

  const searchMovies = async () => {
    if (!search) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&s=${search}`
      );

      const data = await response.json();

      if (data.Response === "True") {
        const movieDetails = await Promise.all(
          data.Search.map(async (movie) => {
            const response = await fetch(
              `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&i=${movie.imdbID}`
            );

            return await response.json();
          })
        );

        setMovies(movieDetails);
      } else {
        setMovies([]);
        setError("Movie not found");
      }
    } catch {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  const filteredMovies =
    category === "All"
      ? movies
      : movies.filter((movie) => movie.Genre?.includes(category));

  return (
    <div>
      <h1>🎬 Movie Explorer</h1>

      <div>
        <button onClick={() => setCategory("All")}>All</button>
        <button onClick={() => setCategory("Action")}>Action</button>
        <button onClick={() => setCategory("Comedy")}>Comedy</button>
        <button onClick={() => setCategory("Drama")}>Drama</button>
        <button onClick={() => setCategory("Horror")}>Horror</button>
      </div>

      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={searchMovies}>Search</button>

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      <div>
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            title={movie.Title}
            year={movie.Year}
            image={movie.Poster}
            rating={movie.imdbRating}
            genre={movie.Genre}
            movie={movie}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;