import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { HeroSection } from "@/components/hero-section";
import { MovieCard } from "@/components/movie-card";
import { MovieDetailModal } from "@/components/movie-detail-modal";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/empty-state";
import { Film } from "lucide-react";
import { Pelicula, Usuario } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface HomeProps {
  currentUser: Usuario | null;
  onToggleFavorite?: (peliculaId: number) => Promise<void>;
}

export default function Home({ currentUser, onToggleFavorite }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>("titulo");
  const [selectedMovie, setSelectedMovie] = useState<Pelicula | null>(null);

  const { data: peliculas = [], isLoading, error: peliculasError } = useQuery<Pelicula[]>({
    queryKey: ["/api/peliculas"],
  });

  const { data: favoritos = [], error: favoritosError } = useQuery<Pelicula[]>({
    queryKey: ["/api/usuarios", currentUser?.id, "favoritos"],
    enabled: !!currentUser,
  });

  const uniqueGenres = Array.from(
    new Set(peliculas.map((p) => p.genero).filter(Boolean))
  ) as string[];

  const uniqueYears = Array.from(
    new Set(peliculas.map((p) => p.año).filter(Boolean))
  )
    .sort((a, b) => b - a)
    .map(String);

  const filteredPeliculas = peliculas
    .filter((pelicula) => {
      const matchesSearch =
        !searchQuery ||
        pelicula.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pelicula.director?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pelicula.genero?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesGenre = !selectedGenre || pelicula.genero === selectedGenre;
      const matchesYear = !selectedYear || pelicula.año?.toString() === selectedYear;

      return matchesSearch && matchesGenre && matchesYear;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "año":
          return (b.año || 0) - (a.año || 0);
        case "calificacion":
          return (b.calificacion || 0) - (a.calificacion || 0);
        default:
          return a.titulo.localeCompare(b.titulo);
      }
    });

  const favoritoIds = new Set(favoritos.map((f) => f.id));

  const handleToggleFavorite = async (peliculaId: number) => {
    if (onToggleFavorite) {
      await onToggleFavorite(peliculaId);
    }
  };

  return (
    <div className="min-h-screen">
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        genres={uniqueGenres}
        selectedGenre={selectedGenre}
        onGenreSelect={setSelectedGenre}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold font-serif mb-2" data-testid="text-catalog-title">
              Catálogo de Películas
            </h2>
            <p className="text-muted-foreground">
              {filteredPeliculas.length} película{filteredPeliculas.length !== 1 ? "s" : ""} encontrada{filteredPeliculas.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {selectedYear && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedYear(null)}
                data-testid="button-clear-year"
              >
                Año: {selectedYear} ✕
              </Button>
            )}

            <Select value={selectedYear || "all"} onValueChange={(v) => setSelectedYear(v === "all" ? null : v)}>
              <SelectTrigger className="w-32" data-testid="select-year">
                <SelectValue placeholder="Año" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los años</SelectItem>
                {uniqueYears.map((year) => (
                  <SelectItem key={year} value={year}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40" data-testid="select-sort">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="titulo">A-Z</SelectItem>
                <SelectItem value="año">Más recientes</SelectItem>
                <SelectItem value="calificacion">Mejor valoradas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {peliculasError ? (
          <EmptyState
            title="Error al cargar películas"
            description="No se pudo conectar con el servidor. Por favor, asegúrate de que la API esté corriendo en localhost:8000 y recarga la página."
            icon={Film}
            actionLabel="Recargar página"
            onAction={() => window.location.reload()}
          />
        ) : isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="aspect-[2/3] rounded-lg" />
              </div>
            ))}
          </div>
        ) : filteredPeliculas.length === 0 ? (
          <EmptyState
            title="No se encontraron películas"
            description="Intenta ajustar tus filtros de búsqueda o explora todo el catálogo"
            icon={Film}
            actionLabel="Limpiar filtros"
            onAction={() => {
              setSearchQuery("");
              setSelectedGenre(null);
              setSelectedYear(null);
            }}
          />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6" data-testid="grid-movies">
            {filteredPeliculas.map((pelicula) => (
              <MovieCard
                key={pelicula.id}
                pelicula={pelicula}
                isFavorite={favoritoIds.has(pelicula.id)}
                onToggleFavorite={currentUser ? handleToggleFavorite : undefined}
                onClick={() => setSelectedMovie(pelicula)}
              />
            ))}
          </div>
        )}
      </div>

      <MovieDetailModal
        pelicula={selectedMovie}
        isOpen={!!selectedMovie}
        onClose={() => setSelectedMovie(null)}
        isFavorite={selectedMovie ? favoritoIds.has(selectedMovie.id) : false}
        onToggleFavorite={currentUser ? handleToggleFavorite : undefined}
      />
    </div>
  );
}
