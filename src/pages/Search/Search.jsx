import React, { useState, useEffect } from "react";
import { useDebounce } from "../../components/Hooks/useDebounce";
import { Link } from "react-router-dom"; // ← Add this import!

const Search = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const debouncedQuery = useDebounce(query, 500); // 500ms delay

  // Define options here (copy from your TitleCards.jsx)
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzY2VlM2NlNTExYmRjNTIzNzg0ODhjMTU4MDg1MGI3ZCIsIm5iZiI6MTczOTM2MjU4OC4xNzcsInN1YiI6IjY3YWM5MTFjNWMwZTY3ZTU2YmJiNTU4NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.BtWJEdhCryAvxsJIiDEGk-7Kl7O02NFWEGolC8k2WwE",
    },
  };

  useEffect(() => {
    if (debouncedQuery.length >= 2) {
      searchMovies(debouncedQuery);
    }
  }, [debouncedQuery]);

  const searchMovies = async (searchQuery) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/multi?query=${searchQuery}&language=en-US&page=1`,
        options,
      );
      const data = await res.json();
      setResults(data.results.filter((item) => item.media_type !== "person"));
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="search-page">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search movies, TV shows..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
      </div>
      <div className="search-results">
        {results.map((item) => (
          <Link to={`/player/${item.id}`} key={item.id}>
            <img src={`https://image.tmdb.org/t/p/w300${item.poster_path}`} />
            <p>{item.title || item.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Search;
