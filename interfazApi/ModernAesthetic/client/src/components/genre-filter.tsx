import { Badge } from "@/components/ui/badge";

interface GenreFilterProps {
  genres: string[];
  selectedGenre: string | null;
  onSelectGenre: (genre: string | null) => void;
}

export function GenreFilter({ genres, selectedGenre, onSelectGenre }: GenreFilterProps) {
  return (
    <div className="flex gap-2 flex-wrap justify-center">
      <Badge
        variant={selectedGenre === null ? "default" : "outline"}
        className="cursor-pointer px-4 py-2 hover-elevate active-elevate-2"
        onClick={() => onSelectGenre(null)}
        data-testid="filter-genre-all"
      >
        Todos
      </Badge>
      {genres.map((genre) => (
        <Badge
          key={genre}
          variant={selectedGenre === genre ? "default" : "outline"}
          className="cursor-pointer px-4 py-2 hover-elevate active-elevate-2"
          onClick={() => onSelectGenre(genre)}
          data-testid={`filter-genre-${genre.toLowerCase()}`}
        >
          {genre}
        </Badge>
      ))}
    </div>
  );
}
