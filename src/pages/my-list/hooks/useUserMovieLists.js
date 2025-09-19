import { useState, useEffect, useCallback } from 'react';
import * as userMovieListService from '../../../services/api/userMovieList';

const RESOURCE = '/userMovieList';

export const useUserMovieLists = (userId = 1) => {
  const [userMovieList, setUserMovieList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch user movie list
  const fetchList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
  const data = await userMovieListService.getUserMovieList(userId);
  setUserMovieList(data || []);
    } catch (err) {
      setError(err);
      console.error('Error fetching user movie list:', err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Add new entry
  const addEntry = useCallback(async (entry) => {
    try {
  const created = await userMovieListService.createEntry(entry);
  setUserMovieList(prev => [...prev, created]);
  return created;
    } catch (err) {
      console.error('Error adding entry:', err);
      throw err;
    }
  }, []);

  // Update entry
  const updateEntry = useCallback(async (id, changes) => {
    try {
  const updated = await userMovieListService.updateEntry(id, changes);
  setUserMovieList(prev => prev.map(item => item.id === id ? updated : item));
  return updated;
    } catch (err) {
      console.error('Error updating entry:', err);
      throw err;
    }
  }, []);

  // Delete entry
  const deleteEntry = useCallback(async (id) => {
    try {
  await userMovieListService.deleteEntry(id);
  setUserMovieList(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error('Error deleting entry:', err);
      throw err;
    }
  }, []);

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
