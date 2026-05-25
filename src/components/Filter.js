import React from 'react';

function Filter({ searchTerm, setSearchTerm, minRating, setMinRating }) {
  return (
    <div className="glass border border-white/10 p-6 rounded-3xl mb-8 shadow-xl">
      <div className="flex flex-col lg:flex-row gap-5">
        
        {/* Title Search */}
        <div className="flex-1">
          <label className="block text-xs font-semibold tracking-[1px] text-white/60 mb-2 px-1">
            SEARCH BY TITLE
          </label>
          <div className="relative group">
            <div className="absolute left-5 top-4 text-white/40 group-focus-within:text-blue-400 transition-colors">
              🔍
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search movies..."
              className="w-full bg-white/5 border border-white/20 focus:border-blue-500 pl-12 py-3.5 text-lg rounded-2xl placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all"
            />
          </div>
        </div>
        
        {/* Rating Filter */}
        <div className="lg:w-80">
          <div className="flex items-center justify-between mb-2 px-1">
            <label className="text-xs font-semibold tracking-[1px] text-white/60">
              MINIMUM RATING
            </label>
            <div className="font-mono text-sm font-bold px-3 py-0.5 bg-white/10 rounded-xl tabular-nums">
              {minRating.toFixed(1)}
            </div>
          </div>
          <div className="px-1 flex items-center gap-4">
            <input
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={minRating}
              onChange={(e) => setMinRating(parseFloat(e.target.value))}
              className="custom-range flex-1 accent-blue-500"
            />
            <div className="flex items-center gap-1 text-xs text-white/60 font-mono w-[52px] justify-end">
              <span>0</span>
              <span className="text-white/30">—</span>
              <span>10</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Filter;