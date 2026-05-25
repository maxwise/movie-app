import React from 'react';

function MovieCard({ movie }) {
  return (
    <div className="movie-card bg-white rounded-3xl overflow-hidden shadow-xl shadow-black/40 group border border-white/10">
      {/* Poster */}
      <div className="relative overflow-hidden">
        <img 
          src={movie.posterURL || 'https://picsum.photos/id/1015/300/400'} 
          alt={movie.title}
          className="w-full aspect-[4/3] object-cover group-hover:scale-110 transition-transform duration-700"
          onError={(e) => { e.target.src = 'https://picsum.photos/id/1015/300/400'; }}
        />
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md text-white px-3.5 py-1 rounded-2xl flex items-center gap-1.5 shadow-lg">
          <span className="text-yellow-400 text-lg">★</span>
          <span className="font-bold text-sm tracking-tighter">{movie.rating.toFixed(1)}</span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-bold text-2xl leading-tight tracking-tight text-gray-900 line-clamp-2 flex-1">
            {movie.title}
          </h3>
        </div>
        
        <p className="text-gray-600 text-[15px] leading-relaxed line-clamp-3 mb-5 min-h-[72px]">
          {movie.description}
        </p>
        
        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-emerald-600 tracking-wider">IN COLLECTION</span>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-gray-500 font-medium tracking-widest">RATING</div>
            <div className="font-mono text-lg font-bold text-yellow-500 -mt-0.5">
              {movie.rating}/10
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;