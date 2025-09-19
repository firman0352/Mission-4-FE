import http from '../../utils/http.js';

const RESOURCE = '/userMovieList';

export const getUserMovieList = async (userId) => {
  const res = await http.get(`${RESOURCE}?userId=${userId}`);
  return res.data;
};

export const createEntry = async (entry) => {
  const res = await http.post(RESOURCE, entry);
  return res.data;
};

export const updateEntry = async (id, changes) => {
  const res = await http.put(`${RESOURCE}/${id}`, changes);
  return res.data;
};

export const deleteEntry = async (id) => {
  await http.delete(`${RESOURCE}/${id}`);
};

export default {
  getUserMovieList,
  createEntry,
  updateEntry,
  deleteEntry,
};
