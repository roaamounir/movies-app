import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import data from "../../data/data.json";

export const fetchMovies = createAsyncThunk("movies/fetchMovies", async () => {
  return data; 
});

const moviesSlice = createSlice({
  name: "movies",
  initialState: { list: [], loading: false, error: null },
  reducers: {
    addMovie: (state, action) => {
      state.list.push(action.payload);
    },
    updateMovie: (state, action) => {
      const { id, updatedMovie } = action.payload;
      state.list = state.list.map((m) =>
        m.id === id ? { ...m, ...updatedMovie } : m
      );
    },
    deleteMovie: (state, action) => {
      state.list = state.list.filter((m) => m.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { addMovie, updateMovie, deleteMovie } = moviesSlice.actions;
export default moviesSlice.reducer;
