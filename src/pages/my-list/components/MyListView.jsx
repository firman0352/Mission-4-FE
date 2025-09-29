import React from 'react';
import useMockMovieData from '../../home/hooks/mockMovieData';

const MyListView = ({ filteredItems, onStatusChange, onRemove }) => {
  const movieData = useMockMovieData();

  const getMovieDetails = (movieId) => {
    return movieData.movies.find(movie => movie.id === movieId) || {
      title: 'Unknown Movie',
      rating: 'N/A',
      bannerImg: '/banner/1.png'
    };
  };

  if (filteredItems.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center shadow-lg">
          <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h3 className="text-xl font-medium text-gray-400 mb-2">Belum ada konten</h3>
        <p className="text-gray-500 mb-6">Tambahkan film atau series ke daftar Anda</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      {filteredItems.map((item) => {
        const movieDetails = getMovieDetails(item.movieId);
        return (
          <div key={item.id} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors group">
            <div className="w-16 h-24 sm:w-20 sm:h-28 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={movieDetails.bannerImg}
                alt={movieDetails.title}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white text-base sm:text-lg mb-1 line-clamp-2">{movieDetails.title}</h3>
              <p className="text-gray-400 text-xs sm:text-sm mb-2">{movieDetails.rating} • {item.status}</p>
              
              {/* Badges */}
              <div className="flex gap-2 flex-wrap">
                {movieDetails.isTop10 && (
                  <span className="text-xs bg-red-600 text-white px-2 py-1 rounded-full">Top 10</span>
                )}
                {movieDetails.isNewEpisode && (
                  <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">New</span>
                )}
              </div>
            </div>
            
            <div className="flex gap-2 sm:gap-3 items-center flex-shrink-0">
              {/* Status Dropdown */}
              <select
                value={item.status}
                onChange={(e) => onStatusChange(item.id, e.target.value)}
                className="bg-gray-700 text-white px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm border border-gray-600 focus:border-blue-500 focus:outline-none min-w-[100px] sm:min-w-[120px]"
              >
                <option value="Plan to Watch">Plan to Watch</option>
                <option value="Watching">Watching</option>
                <option value="Watched">Watched</option>
              </select>
              
              <button
                onClick={() => {
                  if (window.confirm('Hapus dari daftar?')) {
                    onRemove(item.id);
                  }
                }}
                className="p-1.5 sm:p-2 text-gray-400 hover:text-red-400 hover:bg-gray-700 rounded-lg transition-colors"
              >
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MyListView;
