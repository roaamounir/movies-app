// import React, { useState, useEffect } from "react";
// import { MovieContext } from "./MovieContext";
// import axios from "axios";

// const MovieContextProvider = ({ children }) => {
//   const [movies, setMovies] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios
//       .get(
//         "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=9813ce01a72ca1bd2ae25f091898b1c7"
//       )
//       .then((res) => setMovies(res.data.results))
//       .catch((err) => console.error(err))
//       .finally(() => setLoading(false));
//   }, []);

//   const addMovie = (movie) => setMovies([...movies, movie]);
//   const updateMovie = (id, updatedMovie) =>
//     setMovies(movies.map((m) => (m.id === id ? { ...m, ...updatedMovie } : m)));
//   const deleteMovie = (id) => setMovies(movies.filter((m) => m.id !== id));

//   return (
//     <MovieContext.Provider
//       value={{ movies, addMovie, updateMovie, deleteMovie, loading }}
//     >
//       {children}
//     </MovieContext.Provider>
//   );
// };

// export default MovieContextProvider;
