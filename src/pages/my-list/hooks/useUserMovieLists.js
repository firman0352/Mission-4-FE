import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserMovieList, addUserMovieEntry, updateUserMovieEntry, deleteUserMovieEntry } from '../../../store/redux/slices/userListSlice.js';

export const useUserMovieLists = (userId = 1) => {
  const dispatch = useDispatch();
  const { userMovieList, loading, error } = useSelector((state) => state.userList);

  // Fetch user movie list
  const fetchList = useCallback(() => {
    dispatch(fetchUserMovieList(userId));
  }, [dispatch, userId]);

  // Add new entry
  const addEntry = async (entry) => {
    const result = await dispatch(addUserMovieEntry(entry));
    return result.payload;
  };

  // Update entry
  const updateEntry = async (id, changes) => {
    const result = await dispatch(updateUserMovieEntry({ id, changes }));
    return result.payload;
  };

  // Delete entry
  const deleteEntry = async (id) => {
    await dispatch(deleteUserMovieEntry(id));
  };

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  return {
    userMovieList,
    loading,
    error,
    fetchList,
    addEntry,
    updateEntry,
    deleteEntry,
  };
};

export default useUserMovieLists;
