import React, { useState, useMemo } from 'react';
import MovieCard from './components/MovieCard';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovieModal from './components/AddMovieModal';

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
      posterURL: "https://picsum.photos/id/1015/300/400",
      rating: 8.8
    },
    {
      id: 2,
      title: "The Matrix",
      description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
      posterURL: "https://picsum.photos/id/102/300/400",
      rating: 8.7
    },
    {
      id: 3,
      title: "Interstellar",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival as Earth becomes uninhabitable.",
      posterURL: "https://picsum.photos/id/1033/300/400",
      rating: 8.6
    },
    {
      id: 4,
      title: "The Dark Knight",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      posterURL: "https://picsum.photos/id/106/300/400",
      rating: 9.0
    },
    {
      id: 5,
      title: "Parasite",
      description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
      posterURL: "https://picsum.photos/id/1074/300/400",
      rating: 8.5
    },
    {
      id: 6,
      title: "Dune: Part Two",
      description: "Paul Atreides unites Chani and the Fremen while seeking revenge for his father's death and a better future for his people.",
      posterURL: "https://picsum.photos/id/1018/300/400",
      rating: 8.9
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [showAddModal, setShowAddModal] = useState(false);

  // Filtered and sorted movies using useMemo for performance
  const filteredMovies = useMemo(() => {
    return movies
      .filter(movie => {
        const matchesTitle = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRating = movie.rating >= minRating;
        return matchesTitle && matchesRating;
      })
      .sort((a, b) => b.rating - a.rating);
  }, [movies, searchTerm, minRating]);

  const handleAddMovie = (newMovie) => {
    setMovies(prevMovies => [newMovie, ...prevMovies]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
        <div className="max-w-screen-2xl mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-x-4">
            <div className="flex items-center justify-center w-11 h-11 bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 rounded-2xl shadow-inner">
              <span className="text-white text-4xl drop-shadow-sm">🎥</span>
            </div>
            <div>
              <div className="font-bold text-3xl tracking-tighter">CineVault</div>
              <div className="text-[9px] text-white/50 -mt-1 tracking-[2px] font-mono">REACT HOOKS</div>
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="group flex items-center gap-x-3 px-7 h-11 bg-white hover:bg-white text-slate-900 font-semibold text-sm rounded-3xl transition-all active:scale-[0.985] shadow-xl shadow-black/60"
          >
            <span className="text-xl group-hover:rotate-90 transition-transform inline-block">+</span>
            <span className="font-semibold tracking-wider">ADD MOVIE</span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-screen-2xl mx-auto px-8 pt-12 pb-4">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-white/5 rounded-3xl mb-4 text-xs tracking-[2px] font-mono text-white/70">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
            PERSONAL COLLECTION
          </div>
          <h1 className="text-7xl font-bold tracking-tighter leading-none mb-4">
            Your favorite<br />movies &amp; shows.
          </h1>
          <p className="text-2xl text-white/70 max-w-md">
            Built with React Hooks. Filter, discover, and grow your vault.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-screen-2xl mx-auto px-8 pb-20">
        
        {/* Filter Component */}
        <Filter 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          minRating={minRating} 
          setMinRating={setMinRating} 
        />

        {/* Stats */}
        <div className="flex items-center justify-between mb-5 px-2">
          <div className="flex items-center gap-3">
            <div className="text-sm font-medium text-white/80">
              {filteredMovies.length} {filteredMovies.length === 1 ? 'movie' : 'movies'}
            </div>
            {(searchTerm || minRating > 0) && (
              <div className="text-xs px-3 py-px bg-white/10 rounded-full text-white/60">
                filtered
              </div>
            )}
          </div>
          <div className="text-xs text-white/50 flex items-center gap-1.5">
            Sorted by <span className="font-semibold text-white/70">rating ↓</span>
          </div>
        </div>

        {/* Movie List Component */}
        <MovieList movies={filteredMovies} />

        {/* Empty state when no movies at all */}
        {movies.length === 0 && (
          <div className="text-center py-10 text-white/40">
            Start by adding your first movie!
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 py-8">
        <div className="max-w-screen-2xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-y-3 text-xs text-white/40">
          <div>React Hooks Checkpoint • Movie App</div>
          <div className="flex items-center gap-5">
            useState • Filtering • Dynamic UI
            <span className="hidden md:inline">•</span>
            Made for learning
          </div>
        </div>
      </div>

      {/* Add Movie Modal */}
      <AddMovieModal 
        isOpen={showAddModal} 
        onClose={() => setShowAddModal(false)} 
        onAddMovie={handleAddMovie} 
      />
    </div>
  );
}

export default App;