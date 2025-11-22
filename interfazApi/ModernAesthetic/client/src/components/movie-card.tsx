import { Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pelicula } from "@shared/schema";
import { useState } from "react";

interface MovieCardProps {
  pelicula: Pelicula;
  isFavorite?: boolean;
  onToggleFavorite?: (peliculaId: number) => void;
  onClick?: () => void;
}

export function MovieCard({ pelicula, isFavorite = false, onToggleFavorite, onClick }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite?.(pelicula.id);
  };

  return (
    <Card
      className="group relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl border-0 bg-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      data-testid={`card-movie-${pelicula.id}`}
    >
      <div className="relative aspect-[2/3]">
        <img
          src={pelicula.poster_url || "https://via.placeholder.com/400x600?text=Sin+Poster"}
          alt={pelicula.titulo}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
            <h3 className="text-white font-semibold text-base line-clamp-2" data-testid={`text-title-${pelicula.id}`}>
              {pelicula.titulo}
            </h3>
            
            <div className="flex items-center gap-2 flex-wrap">
              {pelicula.año && (
                <Badge variant="secondary" className="text-xs">
                  {pelicula.año}
                </Badge>
              )}
              {pelicula.calificacion && (
                <Badge variant="secondary" className="text-xs">
                  ⭐ {pelicula.calificacion.toFixed(1)}
                </Badge>
              )}
            </div>
            
            {pelicula.genero && (
              <p className="text-white/80 text-xs line-clamp-1">{pelicula.genero}</p>
            )}
            {pelicula.clasificacion && (
              <Badge variant="secondary" className="text-xs">
                {pelicula.clasificacion}
              </Badge>
            )}
          </div>
        </div>

        {onToggleFavorite && (
          <Button
            size="icon"
            variant="ghost"
            className={`absolute top-2 right-2 z-10 backdrop-blur-sm transition-all duration-200 ${
              isFavorite ? "bg-primary/20 text-primary" : "bg-black/40 text-white hover:bg-black/60"
            }`}
            onClick={handleFavoriteClick}
            data-testid={`button-favorite-${pelicula.id}`}
          >
            <Heart className={`h-5 w-5 transition-all ${isFavorite ? "fill-current" : ""}`} />
          </Button>
        )}
      </div>
    </Card>
  );
}
