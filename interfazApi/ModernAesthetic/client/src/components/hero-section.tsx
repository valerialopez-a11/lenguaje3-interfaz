import { SearchBar } from "./search-bar";
import { GenreFilter } from "./genre-filter";
import heroImage from "@assets/generated_images/cinematic_theater_hero_backdrop.png";

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  genres: string[];
  selectedGenre: string | null;
  onGenreSelect: (genre: string | null) => void;
}

export function HeroSection({
  searchQuery,
  onSearchChange,
  genres,
  selectedGenre,
  onGenreSelect,
}: HeroSectionProps) {
  return (
    <div className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-20 space-y-8 text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-serif text-white mb-4" data-testid="text-hero-title">
          Descubre tu próxima
          <br />
          película favorita
        </h1>
        
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8">
          Explora un mundo de cine, guarda tus favoritas y descubre nuevas historias
        </p>

        <div className="flex justify-center mb-6">
          <SearchBar
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Buscar por título, director, género..."
          />
        </div>

        <GenreFilter
          genres={genres}
          selectedGenre={selectedGenre}
          onSelectGenre={onGenreSelect}
        />
      </div>
    </div>
  );
}
