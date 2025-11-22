import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MovieCard } from "@/components/movie-card";
import { MovieDetailModal } from "@/components/movie-detail-modal";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/empty-state";
import { Heart } from "lucide-react";
import { Pelicula, Usuario } from "@shared/schema";
import { useLocation } from "wouter";

interface FavoritosProps {
  currentUser: Usuario | null;
  onToggleFavorite?: (peliculaId: number) => Promise<void>;
}

export default function Favoritos({ currentUser, onToggleFavorite }: FavoritosProps) {
  const [, setLocation] = useLocation();
  const [selectedMovie, setSelectedMovie] = useState<Pelicula | null>(null);

  const { data: favoritos = [], isLoading, error } = useQuery<Pelicula[]>({
    queryKey: ["/api/usuarios", currentUser?.id, "favoritos"],
    enabled: !!currentUser,
  });

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <EmptyState
          title="Selecciona un usuario"
          description="Para ver tus películas favoritas, primero selecciona un usuario desde el menú"
          icon={Heart}
          actionLabel="Ir a Usuarios"
          onAction={() => setLocation("/usuarios")}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Heart className="h-10 w-10 text-primary fill-primary" />
            <h1 className="text-4xl md:text-5xl font-bold font-serif" data-testid="text-favorites-title">
              Mis Favoritos
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            {favoritos.length} película{favoritos.length !== 1 ? "s" : ""} favorita{favoritos.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        {error ? (
          <EmptyState
            title="Error al cargar favoritos"
            description="No se pudo conectar con el servidor. Por favor, verifica que la API esté corriendo."
            icon={Heart}
            actionLabel="Recargar"
            onAction={() => window.location.reload()}
          />
        ) : isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="aspect-[2/3] rounded-lg" />
              </div>
            ))}
          </div>
        ) : favoritos.length === 0 ? (
          <EmptyState
            title="Aún no tienes favoritos"
            description="Explora el catálogo y marca tus películas favoritas para verlas aquí"
            useImage
            actionLabel="Explorar Catálogo"
            onAction={() => setLocation("/")}
          />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6" data-testid="grid-favorites">
            {favoritos.map((pelicula) => (
              <MovieCard
                key={pelicula.id}
                pelicula={pelicula}
                isFavorite={true}
                onToggleFavorite={onToggleFavorite}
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
        isFavorite={selectedMovie ? favoritos.some((f) => f.id === selectedMovie.id) : false}
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  );
}
