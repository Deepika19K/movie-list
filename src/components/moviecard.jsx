import { Star,Play } from "lucide-react";

const IMG_PATH = 'https://image.tmdb.org/t/p/w500';

export const MovieCard = ({ movie, onClick }) => {
  return (
    <div className="relative group bg-[#0c111b] rounded-xl overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-blue-600/30 hover:-translate-y-2 border border-transparent hover:border-blue-500/50">
      <div className="w-full h-[200px] sm:h-[300px] md:h-[380px] lg:h-auto lg:aspect-[2/3] overflow-hidden relative">
        <img
          src={movie.poster_path ? `${IMG_PATH}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:blur-[2px]"
          loading="lazy"
        />
      </div>
      <div className="absolute top-3 right-3 z-10 bg-black/70 backdrop-blur-md px-2 py-1 rounded-md border border-white/10 flex items-center gap-1 shadow-lg">
        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
        <span className="text-white text-[12px] font-black">{movie.vote_average?.toFixed(1) || 'N/A'}</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#030b17] via-[#030b17]/90 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-5 translate-y-4 group-hover:translate-y-0">
        <h2 className="text-white text-lg font-black leading-tight mb-2 line-clamp-2 uppercase italic">{movie.title}</h2>
        <p className="text-zinc-300 text-[11px] leading-relaxed line-clamp-4 mb-4 font-medium italic">{movie.overview}</p>
        <button onClick={onClick} className="w-full bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-black py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 uppercase shadow-lg">
          <Play className="w-3 h-3 fill-current" /> View Details
        </button>
      </div>
      <div className="p-3 bg-[#0c111b] group-hover:opacity-0 transition-opacity duration-300">
        <h3 className="text-xs font-bold truncate text-zinc-100 uppercase tracking-wider">{movie.title}</h3>
      </div>
    </div>
  );
};

