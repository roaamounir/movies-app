// import React, { useContext } from "react";
// import { MovieContext } from "../context/MovieContext";
// import Movie from "../component/Movie";

// const Task = () => {
//   const { movies, loading } = useContext(MovieContext);

//   if (loading) return <h1>Loading......</h1>;

//   return (
//     <div>
//       <h1>Popular Movies (Task)</h1>
//       <div>
//         {movies.map((movie) => (
//           <Movie
//             key={movie.id}
//             id={movie.id}
//             title={movie.title}
//             popularity={movie.popularity}
//             original_language={movie.original_language}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Task;
