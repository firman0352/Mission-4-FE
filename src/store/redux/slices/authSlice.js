import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  user: null,
  loading: true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = { username: action.payload.username };
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('username', action.payload.username);
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('username');
    },
    checkAuth: (state) => {
      const authStatus = localStorage.getItem('isAuthenticated');
      const username = localStorage.getItem('username');
      if (authStatus === 'true' && username) {
        state.isAuthenticated = true;
        state.user = { username };
      }
      state.loading = false;
    },
  },
});

export const { setLoading, login, logout, checkAuth } = authSlice.actions;
export default authSlice.reducer;