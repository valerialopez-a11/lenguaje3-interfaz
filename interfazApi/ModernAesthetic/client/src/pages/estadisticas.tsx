import { useQuery } from "@tanstack/react-query";
import { StatCard } from "@/components/stat-card";
import { EmptyState } from "@/components/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Film, Award, BarChart3 } from "lucide-react";
import { EstadisticasUsuario, Usuario } from "@shared/schema";
import { useLocation } from "wouter";

interface EstadisticasProps {
  currentUser: Usuario | null;
}

export default function Estadisticas({ currentUser }: EstadisticasProps) {
  const [, setLocation] = useLocation();

  const { data: estadisticas, isLoading, error } = useQuery<EstadisticasUsuario>({
    queryKey: ["/api/usuarios", currentUser?.id, "estadisticas"],
    enabled: !!currentUser,
  });

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <EmptyState
          title="Selecciona un usuario"
          description="Para ver estadísticas, primero selecciona un usuario desde el menú"
          icon={BarChart3}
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
            <BarChart3 className="h-10 w-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold font-serif" data-testid="text-stats-title">
              Mis Estadísticas
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Descubre tus preferencias cinematográficas
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        {error ? (
          <EmptyState
            title="Error al cargar estadísticas"
            description="No se pudo conectar con el servidor. Por favor, verifica que la API esté corriendo."
            icon={BarChart3}
            actionLabel="Recargar"
            onAction={() => window.location.reload()}
          />
        ) : isLoading ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-32 rounded-lg" />
              ))}
            </div>
            <Skeleton className="h-96 rounded-lg" />
          </div>
        ) : !estadisticas ? (
          <EmptyState
            title="No hay datos disponibles"
            description="Agrega películas a tus favoritos para ver tus estadísticas"
            icon={BarChart3}
          />
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                title="Total de Favoritos"
                value={estadisticas.total_favoritos}
                icon={Heart}
                description="Películas guardadas"
              />

              <StatCard
                title="Género Favorito"
                value={
                  estadisticas.generos_preferidos[0]?.genero || "N/A"
                }
                icon={Film}
                description={
                  estadisticas.generos_preferidos[0]
                    ? `${estadisticas.generos_preferidos[0].cantidad} películas`
                    : undefined
                }
              />

              <StatCard
                title="Calificación Promedio"
                value={
                  estadisticas.calificacion_promedio
                    ? estadisticas.calificacion_promedio.toFixed(1)
                    : "N/A"
                }
                icon={Award}
                description="De tus favoritos"
              />
            </div>

            {estadisticas.generos_preferidos.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Géneros Preferidos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4" data-testid="chart-genres">
                    {estadisticas.generos_preferidos.slice(0, 5).map((genero, index) => {
                      const maxCantidad = Math.max(
                        ...estadisticas.generos_preferidos.map((g) => g.cantidad)
                      );
                      const percentage = (genero.cantidad / maxCantidad) * 100;

                      return (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{genero.genero}</span>
                            <span className="text-muted-foreground">
                              {genero.cantidad} película{genero.cantidad !== 1 ? "s" : ""}
                            </span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            {estadisticas.peliculas_por_año && estadisticas.peliculas_por_año.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Películas por Año</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {estadisticas.peliculas_por_año.slice(0, 5).map((item, index) => {
                      const maxCantidad = Math.max(
                        ...estadisticas.peliculas_por_año!.map((p) => p.cantidad)
                      );
                      const percentage = (item.cantidad / maxCantidad) * 100;

                      return (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{item.año}</span>
                            <span className="text-muted-foreground">
                              {item.cantidad} película{item.cantidad !== 1 ? "s" : ""}
                            </span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-chart-1 rounded-full transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
