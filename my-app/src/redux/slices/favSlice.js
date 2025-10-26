import { createSlice } from "@reduxjs/toolkit";

const favSlice = createSlice({
  name: "favourites",
  initialState: {
    items: [],
  },
  reducers: {
    addToFav: (state, action) => {
      const exists = state.items.find((m) => m.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFromFav: (state, action) => {
      state.items = state.items.filter((m) => m.id !== action.payload);
    },
  },
});

export const { addToFav, removeFromFav } = favSlice.actions;
export default favSlice.reducer;
