import React, { useState } from 'react';

function AddMovieModal({ isOpen, onClose, onAddMovie }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 7.5
  });

  if (!isOpen) return null;

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.description.trim() || !formData.posterURL.trim()) {
      alert('Please fill in all fields (title, description, and poster URL)');
      return;
    }

    const newMovie = {
      id: Date.now(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      posterURL: formData.posterURL.trim(),
      rating: parseFloat(formData.rating)
    };

    onAddMovie(newMovie);
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      posterURL: '',
      rating: 7.5
    });
    
    onClose();
  };

  const handleClose = () => {
    setFormData({
      title: '',
      description: '',
      posterURL: '',
      rating: 7.5
    });
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
      onClick={handleClose}
    >
      <div 
        className="bg-white text-gray-900 w-full max-w-[440px] rounded-3xl overflow-hidden shadow-2xl modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-8 pt-8 pb-4 bg-gradient-to-r from-slate-900 to-gray-900 text-white">
          <div className="flex justify-between items-start">
            <div>
              <div className="uppercase tracking-[3px] text-xs font-semibold text-white/60 mb-1">NEW ENTRY</div>
              <h2 className="text-3xl font-bold tracking-tighter">Add to Collection</h2>
            </div>
            <button 
              onClick={handleClose}
              className="text-white/60 hover:text-white text-3xl leading-none mt-1 transition-colors"
            >
              ×
            </button>
          </div>
        </div>
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* Title */}
          <div>
            <label className="text-xs font-bold tracking-widest text-gray-500 block mb-1.5">MOVIE TITLE</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="Dune: Messiah"
              className="w-full border-2 border-gray-200 focus:border-blue-600 rounded-2xl px-5 py-[14px] text-lg placeholder:text-gray-400 focus:outline-none transition-all"
              required
            />
          </div>
          
          {/* Description */}
          <div>
            <label className="text-xs font-bold tracking-widest text-gray-500 block mb-1.5">DESCRIPTION</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="A young man must travel through time to prevent a catastrophic future..."
              rows="3"
              className="w-full border-2 border-gray-200 focus:border-blue-600 rounded-2xl px-5 py-4 text-[15px] placeholder:text-gray-400 focus:outline-none resize-y transition-all"
              required
            />
          </div>
          
          {/* Poster URL */}
          <div>
            <label className="text-xs font-bold tracking-widest text-gray-500 block mb-1.5">POSTER IMAGE URL</label>
            <input
              type="url"
              value={formData.posterURL}
              onChange={(e) => handleInputChange('posterURL', e.target.value)}
              placeholder="https://picsum.photos/id/1018/300/400"
              className="w-full border-2 border-gray-200 focus:border-blue-600 rounded-2xl px-5 py-[14px] text-sm placeholder:text-gray-400 focus:outline-none transition-all"
              required
            />
            <p className="text-[10px] text-gray-400 mt-1.5 px-1">
              Tip: Use https://picsum.photos/id/{'{number}'}/300/400
            </p>
          </div>
          
          {/* Rating */}
          <div>
            <div className="flex justify-between items-baseline mb-1.5 px-1">
              <label className="text-xs font-bold tracking-widest text-gray-500">YOUR RATING</label>
              <div className="font-mono text-3xl font-bold text-yellow-500 tabular-nums">
                {parseFloat(formData.rating).toFixed(1)}
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={formData.rating}
              onChange={(e) => handleInputChange('rating', parseFloat(e.target.value))}
              className="custom-range w-full accent-yellow-500"
            />
            <div className="flex justify-between text-[10px] text-gray-400 px-1 mt-0.5">
              <span>0</span>
              <span>10</span>
            </div>
          </div>
          
          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 py-4 text-sm font-semibold border-2 border-gray-200 hover:bg-gray-50 active:bg-gray-100 rounded-2xl transition-all"
            >
              CANCEL
            </button>
            
            <button
              type="submit"
              className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-105 active:brightness-95 text-white font-semibold text-sm tracking-wider rounded-2xl transition-all shadow-lg shadow-blue-500/30"
            >
              ADD TO VAULT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMovieModal;