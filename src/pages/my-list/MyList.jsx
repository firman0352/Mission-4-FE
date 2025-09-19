import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Header from '../../components/shared/Header';
import Footer from '../../components/shared/Footer';
import AddContentModal from './components/AddContentModal';
import MyListTabs from './components/MyListTabs';
import MyListGrid from './components/MyListGrid';
import MyListView from './components/MyListView';
import MyListPageHeader from './components/MyListPageHeader';
import useMockMovieData from '../home/hooks/mockMovieData';
import useUserMovieLists from './hooks/useUserMovieLists';

const STORAGE_KEY = 'userMovieList';

const MyList = () => {
  const [activeTab, setActiveTab] = useState('Plan to Watch');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [addModalOpen, setAddModalOpen] = useState(false);
  
  // Get movie data from home page
  const movieData = useMockMovieData();

  // Use the custom hook for user movie lists
  const { userMovieList, loading, error, addEntry, updateEntry, deleteEntry } = useUserMovieLists(1);

  // Memoized filtered items based on active tab
  const filteredItems = useMemo(() => 
    userMovieList.filter(item => item.status === activeTab),
    [userMovieList, activeTab]
  );

  useEffect(() => {
    console.log('userMovieList', userMovieList);
  }, [userMovieList]);

  useEffect(() => {
    console.log('movieData', movieData);
  }, [movieData]);

  // Memoized tab counts
  const tabCounts = useMemo(() => ({
    'Plan to Watch': userMovieList.filter(item => item.status === 'Plan to Watch').length,
    'Watching': userMovieList.filter(item => item.status === 'Watching').length,
    'Watched': userMovieList.filter(item => item.status === 'Watched').length,
  }), [userMovieList]);

  // Handle adding new content
  const handleAddContent = useCallback(async (newMovie) => {
    // Check for duplicates
    const isDuplicate = userMovieList.some(item => item.movieId === newMovie.id);
    if (isDuplicate) {
      alert('Film ini sudah ada dalam daftar Anda!');
      return;
    }

    const newItem = {
      userId: 1, // dev stub
      movieId: newMovie.id,
      status: newMovie.status,
      addedDate: new Date().toISOString()
    };

    try {
      await addEntry(newItem);
    } catch (e) {
      console.error('Failed to add movie entry:', e);
      alert('Gagal menambahkan film ke daftar. Coba lagi.');
    }
  }, [userMovieList, addEntry]);

  // Handle status change
  const handleStatusChange = useCallback(async (itemId, newStatus) => {
    try {
      await updateEntry(itemId, { status: newStatus });
    } catch (e) {
      console.error('Failed to update status:', e);
      alert('Gagal memperbarui status.');
    }
  }, [updateEntry]);

  // Handle remove item
  const handleRemoveItem = useCallback(async (itemId) => {
    try {
      await deleteEntry(itemId);
    } catch (e) {
      console.error('Failed to remove item:', e);
      alert('Gagal menghapus item.');
    }
  }, [deleteEntry]);

  // Handle modal close
  const handleCloseModal = useCallback(() => {
    setAddModalOpen(false);
  }, []);

  return (
    <div className="bg-[#181A1C] text-white font-[Lato] min-h-screen">
      <Header />
      
      {/* Page Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-20 py-6 md:py-8">
        <MyListPageHeader 
          onAddClick={() => setAddModalOpen(true)}
          viewMode={viewMode}
          onViewChange={setViewMode}
        />

        {/* Tabs */}
        <MyListTabs 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabCounts={tabCounts}
        />

        {/* Content */}
        {loading ? (
          <div className="py-16 text-center text-gray-300">Loading...</div>
        ) : error ? (
          <div className="py-16 text-center text-red-400">Gagal memuat daftar Anda.</div>
        ) : viewMode === 'grid' ? (
          <MyListGrid 
            filteredItems={filteredItems}
            onStatusChange={handleStatusChange}
            onRemove={handleRemoveItem}
          />
        ) : (
          <MyListView 
            filteredItems={filteredItems}
            onStatusChange={handleStatusChange}
            onRemove={handleRemoveItem}
          />
        )}
      </div>

      <Footer />

      {/* Modals */}
      <AddContentModal
        isOpen={addModalOpen}
        onClose={handleCloseModal}
        onAdd={handleAddContent}
        userMovieList={userMovieList}
      />
    </div>
  );
};

export default MyList;
