import { Link } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";

const Home = () => {
  return (
    <Box
      sx={{
        textAlign: "center",
        py: 8,
        px: 2,
        color: "#fff",
      }}
    >
      <Typography variant="h3" gutterBottom fontWeight="bold">
        Welcome to Movie App
      </Typography>

      <Typography variant="h6" gutterBottom>
        Discover the latest movies and manage your favourites!
      </Typography>

      <Button
        component={Link}
        to="/movies"
        variant="contained"
        sx={{
          mt: 3,
          px: 4,
          py: 1.5,
          backgroundColor: "#04BFAD",
          borderRadius: "8px",
          fontSize: "18px",
          fontWeight: "bold",
          "&:hover": {
            backgroundColor: "#039B8A",
          },
        }}
      >
        Go to Movies
      </Button>
    </Box>
  );
};

export default Home;
