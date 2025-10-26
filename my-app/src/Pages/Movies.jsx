import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addMovie,
  updateMovie,
  deleteMovie,
  fetchMovies,
} from "../redux/slices/moviesSlice";
import { addToFav, removeFromFav } from "../redux/slices/favSlice";
import { Link } from "react-router-dom";
import Movie from "../component/Movie";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  IconButton,
} from "@mui/material";

const Movies = () => {
  const { list, loading, error } = useSelector((state) => state.movies);
  const favList = useSelector((state) => state.favourites.items);
  const dispatch = useDispatch();

  const [newTitle, setNewTitle] = useState("");
  const [editingMovie, setEditingMovie] = useState(null);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  const handleAddOrUpdate = () => {
    if (!newTitle) return;

    if (editingMovie) {
      dispatch(
        updateMovie({
          id: editingMovie.id,
          updatedMovie: { title: newTitle },
        })
      );
      setEditingMovie(null);
    } else {
      dispatch(
        addMovie({
          id: Date.now(),
          title: newTitle,
          popularity: 0,
          original_language: "en",
          poster_path: null,
        })
      );
    }

    setNewTitle("");
  };

  const handleEditClick = (movie) => {
    setEditingMovie(movie);
    setNewTitle(movie.title);
  };

  if (loading)
    return (
      <Typography align="center" color="white" variant="h4">
        Loading...
      </Typography>
    );
  if (error)
    return (
      <Typography align="center" color="error" variant="h4">
        {error}
      </Typography>
    );

  return (
    <Box sx={{ p: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          mb: 4,
          flexWrap: "wrap",
        }}
      >
        <TextField
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Movie title"
          variant="outlined"
          sx={{ bgcolor: "white", borderRadius: 1, width: 300 }}
        />
        <Button
          variant="contained"
          onClick={handleAddOrUpdate}
          sx={{
            bgcolor: editingMovie ? "orange" : "#04BFAD",
            fontWeight: "bold",
          }}
        >
          {editingMovie ? "Update Movie" : "Add Movie"}
        </Button>
        {editingMovie && (
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              setEditingMovie(null);
              setNewTitle("");
            }}
            sx={{ fontWeight: "bold" }}
          >
            Cancel
          </Button>
        )}
      </Box>

      <Typography
        variant="h3"
        align="center"
        sx={{ mb: 4, color: "white", fontWeight: "bold" }}
      >
        All Movies
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {list.map((m) => {
          const isFav = favList.some((fav) => fav.id === m.id);

          return (
            <Grid key={m.id} item xs={12} sm={6} md={4} lg={3}>
              <Movie
                id={m.id}
                title={m.title}
                popularity={m.popularity}
                original_language={m.original_language}
                poster_path={m.poster_path}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.5,
                    mt: 2,
                    width: "100%",
                  }}
                >
                  <IconButton
                    onClick={() =>
                      isFav
                        ? dispatch(removeFromFav(m.id))
                        : dispatch(addToFav(m))
                    }
                    sx={{ alignSelf: "flex-start" }}
                  >
                    {isFav ? (
                      <FavoriteIcon sx={{ fontSize: 32, color: "red" }} />
                    ) : (
                      <FavoriteBorderIcon
                        sx={{ fontSize: 32, color: "#04BFAD" }}
                      />
                    )}
                  </IconButton>

                  <Button
                    component={Link}
                    to={`/movies/${m.id}`}
                    variant="contained"
                    fullWidth
                    sx={{ bgcolor: "#062a2fff", fontWeight: "bold" }}
                  >
                    Details
                  </Button>

                  <Button
                    onClick={() => {
                      if (isFav) dispatch(removeFromFav(m.id));
                      dispatch(deleteMovie(m.id));
                    }}
                    variant="contained"
                    color="error"
                    fullWidth
                    sx={{ fontWeight: "bold" }}
                  >
                    Delete
                  </Button>

                  <Button
                    onClick={() => handleEditClick(m)}
                    variant="contained"
                    fullWidth
                    sx={{ bgcolor: "orange", fontWeight: "bold" }}
                  >
                    Update
                  </Button>
                </Box>
              </Movie>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default Movies;
