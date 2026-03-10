import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, Star, X, ChevronDown, Check,LayoutGrid } from 'lucide-react';
import { MovieCard } from './moviecard';

const API_KEY = 'fc1f00ecf3adac7ef49707af2f130d27';
const IMG_PATH = 'https://image.tmdb.org/t/p/w500';

export const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [genreSearch, setGenreSearch] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`);
        const data = await response.json();
        setGenres(data.genres || []);
      } catch (error) { console.error(error); }
    };
    fetchGenres();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchMovies = useCallback(async (pageNum, query, genreId) => {
    setLoading(true);
    try {
      let endpoint = query
        ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${pageNum}`
        : `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&sort_by=popularity.desc&page=${pageNum}&with_genres=${genreId || ''}`;

      const response = await fetch(endpoint);
      const data = await response.json();
      if (data.results) {
        setMovies((prev) => (pageNum === 1 ? data.results : [...prev, ...data.results]));
        setHasMore(data.page < data.total_pages);
      }
    } catch (error) { console.error(error); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => {
    setMovies([]);
    setPage(1);
    fetchMovies(1, debouncedSearch, selectedGenre?.id);
  }, [debouncedSearch, selectedGenre, fetchMovies]);

  useEffect(() => {
    if (page > 1) fetchMovies(page, debouncedSearch, selectedGenre?.id);
  }, [page, fetchMovies, debouncedSearch, selectedGenre]);

  const observer = useRef();
  const lastMovieElementRef = useCallback((node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) setPage((prev) => prev + 1);
    });
    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  const filteredGenres = genres.filter(g => 
    g.name.toLowerCase().includes(genreSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#030b17] text-white font-sans selection:bg-blue-500/30">
      <header className="sticky top-0 z-50 bg-[#030b17]/90 backdrop-blur-2xl border-b border-blue-900/30 px-6 py-4">
        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-1.5 h-7 bg-blue-600 rounded-full animate-pulse"></div>
            <h1 className="text-3xl font-black tracking-tighter !text-blue-600 uppercase italic">
              MOVIE<span className="text-white"> LIST</span>
            </h1>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-2/3 justify-end">
            
            <div className="relative w-full sm:w-72" ref={dropdownRef}>
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`w-full flex items-center justify-between bg-blue-950/20 border border-blue-900/50 rounded-xl px-4 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:border-blue-500/50 ${isDropdownOpen ? 'ring-2 ring-blue-500/20 border-blue-500' : ''}`}>
                <div className="flex items-center gap-2 truncate">
                  <LayoutGrid className="w-4 h-4 text-blue-500" />
                  <span className={selectedGenre ? "text-white tracking-tighter" : "text-zinc-500 tracking-tighter"}>
                    {selectedGenre ? selectedGenre.name : "Categories"}
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180 text-blue-500' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full mt-2 w-full bg-[#0a1628] border border-blue-900/50 rounded-xl shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
                  <div className="p-2 border-b border-blue-900/30">
                    <div className="relative">
                      <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-500" />
                      <input 
                        type="text"
                        className="w-full bg-blue-900/20 border border-blue-800/30 rounded-lg py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-blue-500"
                        placeholder="Filter genres..."
                        value={genreSearch}
                        onChange={(e) => setGenreSearch(e.target.value)}
                        autoFocus
                      />
                    </div>
                  </div>
                  <div className="max-h-64 overflow-y-auto custom-scrollbar">
                    <button
                      onClick={() => { setSelectedGenre(null); setIsDropdownOpen(false); }}
                      className="w-full flex items-center justify-between px-4 py-3 text-[11px] font-black uppercase tracking-tighter hover:bg-blue-600/10 transition-colors text-zinc-400 hover:text-white"
                    >
                      All Movies {!selectedGenre && <Check className="w-3 h-3 text-blue-500" />}
                    </button>
                    {filteredGenres.map((genre) => (
                      <button
                        key={genre.id}
                        onClick={() => { setSelectedGenre(genre); setIsDropdownOpen(false); setGenreSearch(''); }}
                        className="w-full flex items-center justify-between px-4 py-3 text-[11px] font-black uppercase tracking-tighter hover:bg-blue-600/10 transition-colors border-t border-blue-900/10 text-zinc-400 hover:text-white"
                      >
                        {genre.name}
                        {selectedGenre?.id === genre.id && <Check className="w-3 h-3 text-blue-500" />}
                      </button>
                    ))}
                    {filteredGenres.length === 0 && (
                      <div className="p-4 text-center text-xs text-zinc-600 uppercase font-bold">No Match</div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="relative w-full sm:w-72 group">
              <input
                type="text"
                placeholder="Search movies..."
                className="w-full bg-blue-950/20 border border-blue-900/50 text-white rounded-xl py-3 px-12 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 placeholder:text-zinc-600"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-blue-500" />
              {searchTerm && <X className="absolute right-4 top-3.5 h-5 w-5 text-zinc-500 cursor-pointer hover:text-white" onClick={() => setSearchTerm('')} />}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto p-6">
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-md font-black uppercase text-zinc-500">
              {debouncedSearch ? "Search Results" : selectedGenre ? selectedGenre.name : "Featured Content"}
            </h2>
          </div>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-600 to-transparent rounded-full"></div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {movies.map((movie, index) => (
            <div ref={movies.length === index + 1 ? lastMovieElementRef : null} key={`${movie.id}-${index}`}>
              <MovieCard movie={movie} onClick={() => setSelectedMovie(movie)} />
            </div>
          ))}
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        {!loading && movies.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="relative">
            <Search className="w-8 h-8 text-blue-900" />
          </div>
          <span className="text-lg text-zinc-600"> No Movies Found </span>
        </div>
        )}
      </main>

      {selectedMovie && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setSelectedMovie(null)}></div>
          <div className="relative bg-[#030b17] w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl border border-blue-900/30 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <button onClick={() => setSelectedMovie(null)} className="absolute top-6 right-6 z-10 bg-black/50 hover:bg-blue-600 p-2 rounded-full transition-colors"><X className="w-6 h-6 text-white" /></button>
            <div className="flex flex-col lg:flex-row">
              <img src={selectedMovie.poster_path ? `${IMG_PATH}${selectedMovie.poster_path}` : ''} alt="" className="w-full lg:w-2/5 object-cover" />
              <div className="p-8 md:p-12 lg:w-3/5">
                <div className="flex items-center gap-3 mb-6">
                   <span className="bg-blue-600 text-[10px] font-black px-2 py-1 rounded tracking-widest uppercase">HD Ultra</span>
                   <div className="flex items-center gap-1 text-yellow-500"><Star className="w-4 h-4 fill-current" /> <span className="font-bold">{selectedMovie.vote_average.toFixed(1)}</span></div>
                </div>
                <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase italic tracking-tighter leading-[0.9]">{selectedMovie.title}</h2>
                <p className="text-zinc-400 text-lg leading-relaxed mb-10 border-l-2 border-blue-600 pl-6 italic">{selectedMovie.overview}</p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <button className="flex-1 bg-blue-600 text-white font-black py-4 rounded-xl uppercase tracking-[0.2em] text-xs hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">Stream Now</button>
                    <button className="flex-1 bg-white/5 text-white font-black py-4 rounded-xl uppercase tracking-[0.2em] text-xs hover:bg-white/10 transition-all">Add to Watchlist</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e3a8a; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #3b82f6; }
      `}</style>
    </div>
  );
};