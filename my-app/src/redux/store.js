import { configureStore } from "@reduxjs/toolkit";
import favReducer from "./slices/favSlice";
import moviesReducer from "./slices/moviesSlice";
import userReducer from "./slices/userSlice";

const store = configureStore({
  reducer: {
    favourites: favReducer,
    movies: moviesReducer,
    user: userReducer,
  },
});

export default store;
