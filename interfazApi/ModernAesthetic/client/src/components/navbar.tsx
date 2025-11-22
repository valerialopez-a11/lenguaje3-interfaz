import { Link, useLocation } from "wouter";
import { Film, Heart, User, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Usuario } from "@shared/schema";

interface NavbarProps {
  currentUser?: Usuario | null;
  onUserSelect?: (usuario: Usuario) => void;
  usuarios?: Usuario[];
}

export function Navbar({ currentUser, onUserSelect, usuarios = [] }: NavbarProps) {
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-xl font-serif hover-elevate active-elevate-2 px-2 py-1 rounded-lg" data-testid="link-home">
              <Film className="h-6 w-6 text-primary" />
              <span>CineHub</span>
            </a>
          </Link>

          <div className="flex items-center gap-2">
            <Link href="/">
              <a>
                <Button
                  variant={location === "/" ? "default" : "ghost"}
                  size="sm"
                  data-testid="link-catalog"
                >
                  <Film className="h-4 w-4 mr-2" />
                  Catálogo
                </Button>
              </a>
            </Link>

            {currentUser && (
              <>
                <Link href="/favoritos">
                  <a>
                    <Button
                      variant={location === "/favoritos" ? "default" : "ghost"}
                      size="sm"
                      data-testid="link-favorites"
                    >
                      <Heart className="h-4 w-4 mr-2" />
                      Favoritos
                    </Button>
                  </a>
                </Link>

                <Link href="/estadisticas">
                  <a>
                    <Button
                      variant={location === "/estadisticas" ? "default" : "ghost"}
                      size="sm"
                      data-testid="link-stats"
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Estadísticas
                    </Button>
                  </a>
                </Link>
              </>
            )}

            <Link href="/usuarios">
              <a>
                <Button
                  variant={location === "/usuarios" ? "default" : "ghost"}
                  size="sm"
                  data-testid="link-users"
                >
                  <User className="h-4 w-4 mr-2" />
                  Usuarios
                </Button>
              </a>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full" data-testid="button-user-menu">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {currentUser?.nombre?.charAt(0).toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  {currentUser ? currentUser.nombre : "Seleccionar Usuario"}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {usuarios.map((usuario) => (
                  <DropdownMenuItem
                    key={usuario.id}
                    onClick={() => onUserSelect?.(usuario)}
                    className="cursor-pointer"
                    data-testid={`menu-user-${usuario.id}`}
                  >
                    <div className="flex flex-col">
                      <span className="font-medium">{usuario.nombre}</span>
                      <span className="text-xs text-muted-foreground">{usuario.correo}</span>
                    </div>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}
