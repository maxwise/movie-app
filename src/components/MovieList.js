import React from 'react';
import MovieCard from './MovieCard';

function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <div className="col-span-full flex flex-col items-center justify-center py-20 px-6 text-center">
        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
          <span className="text-6xl opacity-40">🎬</span>
        </div>
        <h4 className="text-2xl font-semibold mb-2 tracking-tight">No movies found</h4>
        <p className="max-w-xs text-white/60">
          Try broadening your search or lowering the minimum rating filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;