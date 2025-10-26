import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Movie from "../component/Movie";
import { removeFromFav } from "../redux/slices/favSlice";
import { Grid, Button, Typography, Box } from "@mui/material";

const Favourites = () => {
  const favs = useSelector((state) => state.favourites.items);
  const dispatch = useDispatch();

  if (favs.length === 0)
    return (
      <Typography
        variant="h5"
        align="center"
        sx={{ color: "#fff", mt: 4 }}
      >
        No Favourites Yet
      </Typography>
    );

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={3}>
        {favs.map((m) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={m.id}>
            <Movie {...m}>
              <Button
                variant="contained"
                color="error"
                onClick={() => dispatch(removeFromFav(m.id))}
                sx={{ mt: 2, borderRadius: "8px" }}
                fullWidth
              >
                Remove
              </Button>
            </Movie>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Favourites;
