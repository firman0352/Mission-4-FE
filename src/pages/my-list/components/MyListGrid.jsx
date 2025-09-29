import React from 'react';
import useMockMovieData from '../../home/hooks/mockMovieData';

const MyListGrid = ({ filteredItems, onStatusChange, onRemove }) => {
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
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
      {filteredItems.map((item) => {
        const movieDetails = getMovieDetails(item.movieId);
        return (
          <div key={item.id} className="group relative">
            <div className="aspect-[2/3] rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] relative">
              <img
                src={movieDetails.bannerImg}
                alt={movieDetails.title}
                className="w-full h-full object-cover"
              />
              
              {/* Top 10 Badge */}
              {movieDetails.isTop10 && (
                <div className="absolute top-0 right-3 bg-[#B71F1D] w-4 h-6 sm:w-6 sm:h-8 md:w-8 md:h-12 text-white text-[6px] sm:text-[8px] md:text-[12px] font-semibold rounded-tr rounded-bl p-0.5 sm:p-1 md:p-1.5 flex flex-col justify-center items-center gap-0.5 sm:gap-1 md:gap-2 leading-none">
                  <span>Top</span>
                  <span>10</span>
                </div>
              )}

              {/* New Episode Badge */}
              {movieDetails.isNewEpisode && (
                <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 md:top-3 md:left-3 bg-[#0F1E93] text-white text-[4px] sm:text-[6px] md:text-[12px] font-semibold px-1 py-0.5 sm:px-1.5 sm:py-1 md:px-2.5 md:py-1 rounded-full border border-white/10">
                  Episode Baru
                </div>
              )}

              {/* Hover Overlay - Always visible on mobile, hover on desktop */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-2 sm:p-3 md:p-4">
                <div className="flex gap-1 sm:gap-1.5 md:gap-2 mb-2 sm:mb-2.5 md:mb-3">
                  <button
                    onClick={() => {
                      if (window.confirm('Hapus dari daftar?')) {
                        onRemove(item.id);
                      }
                    }}
                    className="bg-red-600/80 backdrop-blur-sm hover:bg-red-600 text-white p-1.5 sm:p-2 md:p-2.5 rounded-full transition-all duration-200 hover:scale-110"
                  >
                    <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                  
                  {/* Status Dropdown */}
                  <div className="relative flex-1">
                    <select
                      value={item.status}
                      onChange={(e) => onStatusChange(item.id, e.target.value)}
                      className="w-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white text-[8px] sm:text-[10px] md:text-xs py-1 sm:py-1.5 md:py-2 px-1 sm:px-2 md:px-3 rounded-lg border border-white/20 focus:outline-none focus:border-white/40 transition-all duration-200"
                    >
                      <option value="Plan to Watch" className="bg-gray-800 text-white">Plan to Watch</option>
                      <option value="Watching" className="bg-gray-800 text-white">Watching</option>
                      <option value="Watched" className="bg-gray-800 text-white">Watched</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Title and Info - Hidden on mobile to match home page */}
            <div className="hidden md:block space-y-2 mt-3">
              <h3 className="font-semibold text-white text-sm line-clamp-2">{movieDetails.title}</h3>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-400">
                  <span>{movieDetails.rating}</span>
                  <span className="mx-1">•</span>
                  <span>{item.status}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MyListGrid;
