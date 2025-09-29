import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice.js';
import moviesSlice from './slices/moviesSlice.js';
import userListSlice from './slices/userListSlice.js';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    movies: moviesSlice,
    userList: userListSlice,
  },
});