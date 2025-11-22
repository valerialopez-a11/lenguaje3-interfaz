import { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/navbar";
import { useToast } from "@/hooks/use-toast";
import { Usuario } from "@shared/schema";
import Home from "@/pages/home";
import Favoritos from "@/pages/favoritos";
import Estadisticas from "@/pages/estadisticas";
import Usuarios from "@/pages/usuarios";
import NotFound from "@/pages/not-found";

function Router() {
  const { toast } = useToast();
  const [currentUser, setCurrentUser] = useState<Usuario | null>(null);

  const { data: usuarios = [] } = useQuery<Usuario[]>({
    queryKey: ["/api/usuarios"],
  });

  useEffect(() => {
    if (!currentUser && usuarios.length > 0) {
      setCurrentUser(usuarios[0]);
    }
  }, [usuarios, currentUser]);

  const toggleFavoriteMutation = useMutation({
    mutationFn: async (peliculaId: number) => {
      if (!currentUser) throw new Error("No hay usuario seleccionado");
      
      const favoritosData = queryClient.getQueryData<any[]>(["/api/usuarios", currentUser.id, "favoritos"]) || [];
      const isFavorite = favoritosData.some((f) => f.id === peliculaId);

      if (isFavorite) {
        await apiRequest("DELETE", `/api/usuarios/${currentUser.id}/favoritos/${peliculaId}`, undefined);
      } else {
        await apiRequest("POST", `/api/usuarios/${currentUser.id}/favoritos/${peliculaId}`, undefined);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/usuarios", currentUser?.id, "favoritos"] });
      queryClient.invalidateQueries({ queryKey: ["/api/usuarios", currentUser?.id, "estadisticas"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "No se pudo actualizar favoritos",
        variant: "destructive",
      });
    },
  });

  const handleToggleFavorite = async (peliculaId: number) => {
    await toggleFavoriteMutation.mutateAsync(peliculaId);
  };

  return (
    <>
      <Navbar
        currentUser={currentUser}
        onUserSelect={setCurrentUser}
        usuarios={usuarios}
      />
      <Switch>
        <Route path="/">
          <Home
            currentUser={currentUser}
            onToggleFavorite={handleToggleFavorite}
          />
        </Route>
        <Route path="/favoritos">
          <Favoritos
            currentUser={currentUser}
            onToggleFavorite={handleToggleFavorite}
          />
        </Route>
        <Route path="/estadisticas">
          <Estadisticas currentUser={currentUser} />
        </Route>
        <Route path="/usuarios" component={Usuarios} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
