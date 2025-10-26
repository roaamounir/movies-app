import React from "react";
import { Card, CardMedia, CardContent, Typography, Box } from "@mui/material";

const Movie = ({
  title,
  popularity,
  original_language,
  poster_path,
  children,
}) => {
  return (
    <Card
      sx={{
        width: 250,
        borderRadius: 3,
        boxShadow: 4,
        bgcolor: "#04453f",
        transition: "0.3s",
        "&:hover": {
          transform: "scale(1.05)",
          boxShadow: 8,
        },
      }}
    >
      {poster_path && (
        <CardMedia
          component="img"
          height="350"
          image={poster_path}
          alt={title}
        />
      )}
      <CardContent>
        <Typography variant="h6" color="white" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="white">
          <strong>Popularity:</strong> {popularity}
        </Typography>
        <Typography variant="body2" color="white">
          <strong>Language:</strong> {original_language}
        </Typography>
        <Box mt={2}>{children}</Box>
      </CardContent>
    </Card>
  );
};

export default Movie;
