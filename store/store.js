import { configureStore } from '@reduxjs/toolkit';
import favoriteReducer from '../slices/favoriteSlice.js';

export const store = configureStore({
  reducer: {
    favorite: favoriteReducer,
  },
});
