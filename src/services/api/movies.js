import http from '../../utils/http.js';

export const getMovies = async () => {
  const res = await http.get('/Movies');
  return res.data;
};

export default {
  getMovies,
};
