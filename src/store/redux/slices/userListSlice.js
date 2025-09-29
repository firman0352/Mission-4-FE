import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as userMovieListService from '../../../services/api/userMovieList.js';

export const fetchUserMovieList = createAsyncThunk(
  'userList/fetchUserMovieList',
  async (userId, { rejectWithValue }) => {
    try {
      const data = await userMovieListService.getUserMovieList(userId);
      return data || [];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addUserMovieEntry = createAsyncThunk(
  'userList/addUserMovieEntry',
  async (entry, { rejectWithValue }) => {
    try {
      const created = await userMovieListService.createEntry(entry);
      return created;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateUserMovieEntry = createAsyncThunk(
  'userList/updateUserMovieEntry',
  async ({ id, changes }, { rejectWithValue }) => {
    try {
      const updated = await userMovieListService.updateEntry(id, changes);
      return updated;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteUserMovieEntry = createAsyncThunk(
  'userList/deleteUserMovieEntry',
  async (id, { rejectWithValue }) => {
    try {
      await userMovieListService.deleteEntry(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const userListSlice = createSlice({
  name: 'userList',
  initialState: {
    userMovieList: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchUserMovieList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserMovieList.fulfilled, (state, action) => {
        state.loading = false;
        state.userMovieList = action.payload;
      })
      .addCase(fetchUserMovieList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add
      .addCase(addUserMovieEntry.pending, (state) => {
        state.loading = true;
      })
      .addCase(addUserMovieEntry.fulfilled, (state, action) => {
        state.loading = false;
        state.userMovieList.push(action.payload);
      })
      .addCase(addUserMovieEntry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update
      .addCase(updateUserMovieEntry.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateUserMovieEntry.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.userMovieList.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.userMovieList[index] = action.payload;
        }
      })
      .addCase(updateUserMovieEntry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete
      .addCase(deleteUserMovieEntry.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteUserMovieEntry.fulfilled, (state, action) => {
        state.loading = false;
        state.userMovieList = state.userMovieList.filter(item => item.id !== action.payload);
      })
      .addCase(deleteUserMovieEntry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default userListSlice.reducer;