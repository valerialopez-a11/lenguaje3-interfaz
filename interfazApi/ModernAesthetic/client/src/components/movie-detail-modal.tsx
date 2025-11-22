import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Clock, Calendar, Star, User } from "lucide-react";
import { Pelicula } from "@shared/schema";

interface MovieDetailModalProps {
  pelicula: Pelicula | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: (peliculaId: number) => void;
}

export function MovieDetailModal({
  pelicula,
  isOpen,
  onClose,
  isFavorite = false,
  onToggleFavorite,
}: MovieDetailModalProps) {
  if (!pelicula) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0" data-testid="modal-movie-detail">
        <div className="grid lg:grid-cols-5 gap-6 p-6">
          <div className="lg:col-span-2">
            <img
              src={pelicula.poster_url || "https://via.placeholder.com/400x600?text=Sin+Poster"}
              alt={pelicula.titulo}
              className="w-full rounded-lg shadow-lg"
            />
          </div>

          <div className="lg:col-span-3 space-y-4">
            <DialogHeader>
              <DialogTitle className="text-3xl font-bold font-serif" data-testid="text-modal-title">
                {pelicula.titulo}
              </DialogTitle>
            </DialogHeader>

            <div className="flex items-center gap-2 flex-wrap">
              {pelicula.genero && (
                <Badge variant="secondary" className="text-sm">
                  {pelicula.genero}
                </Badge>
              )}
              {pelicula.año && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{pelicula.año}</span>
                </div>
              )}
              {pelicula.duracion && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{pelicula.duracion} min</span>
                </div>
              )}
              {pelicula.calificacion && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{pelicula.calificacion.toFixed(1)}/10</span>
                </div>
              )}
            </div>

            {pelicula.director && (
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Director:</span>
                <span className="font-medium">{pelicula.director}</span>
              </div>
            )}

            {pelicula.sinopsis && (
              <div className="prose dark:prose-invert max-w-none">
                <h4 className="text-lg font-semibold mb-2">Sinopsis</h4>
                <p className="text-muted-foreground leading-relaxed">
                  {pelicula.sinopsis}
                </p>
              </div>
            )}

            {pelicula.clasificacion && (
              <div className="flex items-center gap-2 text-sm mt-4">
                <span className="text-muted-foreground">Clasificación:</span>
                <Badge variant="outline">{pelicula.clasificacion}</Badge>
              </div>
            )}

            {onToggleFavorite && (
              <Button
                size="lg"
                variant={isFavorite ? "default" : "outline"}
                className="w-full mt-6"
                onClick={() => onToggleFavorite(pelicula.id)}
                data-testid="button-toggle-favorite-modal"
              >
                <Heart className={`mr-2 h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
                {isFavorite ? "Quitar de Favoritos" : "Agregar a Favoritos"}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
