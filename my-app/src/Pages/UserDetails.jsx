import React from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Box, Typography, Button } from "@mui/material";

const UserDetails = () => {
  const { movieId } = useParams();
  const { list } = useSelector((state) => state.movies);
  const movie = list.find((m) => m.id === Number(movieId));

  if (!movie)
    return (
      <Typography variant="h4" align="center" sx={{ mt: 6, color: "white" }}>
        Movie not found
      </Typography>
    );

  return (
    <Box
      sx={{
        maxWidth: 900,
        mx: "auto",
        mt: 6,
        p: 3,
        borderRadius: 3,
        boxShadow: "0 6px 20px rgba(153, 147, 147, 0.1)",
        bgcolor: "#0a363b",
        display: "flex",
        gap: 4,
        alignItems: "flex-start",
        flexWrap: "wrap",
      }}
    >
      <Box
        component="img"
        src={movie.poster_path}
        alt={movie.title}
        sx={{
          width: 300,
          height: 450,
          borderRadius: 2,
          objectFit: "cover",
        }}
      />

      <Box sx={{ flex: 1, minWidth: 250 }}>
        <Typography variant="h4" sx={{ mb: 2, color: "#dbcece" }}>
          {movie.title}
        </Typography>

        <Typography sx={{ mb: 1.5, color: "#dbcece" }}>
          <strong>Popularity:</strong> {movie.popularity}
        </Typography>

        <Typography sx={{ mb: 1.5, color: "#dbcece" }}>
          <strong>Language:</strong> {movie.original_language}
        </Typography>

        <Typography sx={{ mb: 3, color: "#dbcece", lineHeight: 1.6 }}>
          <strong>Overview:</strong>{" "}
          {movie.overview || "No description available."}
        </Typography>

        <Button
          component={Link}
          to="/movies"
          variant="contained"
          sx={{
            bgcolor: "#062a2f",
            color: "#fff",
            fontWeight: "bold",
            "&:hover": { bgcolor: "#055050" },
          }}
        >
          Back to Movies
        </Button>
      </Box>
    </Box>
  );
};

export default UserDetails;
