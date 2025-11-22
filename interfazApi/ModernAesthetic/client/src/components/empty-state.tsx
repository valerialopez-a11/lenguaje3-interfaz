import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import emptyStateImage from "@assets/generated_images/empty_favorites_state_illustration.png";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  actionLabel?: string;
  onAction?: () => void;
  useImage?: boolean;
}

export function EmptyState({
  title,
  description,
  icon: Icon,
  actionLabel,
  onAction,
  useImage = false,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center" data-testid="empty-state">
      {useImage ? (
        <img
          src={emptyStateImage}
          alt="Estado vacío"
          className="w-48 h-48 mb-6 opacity-80"
        />
      ) : Icon ? (
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
          <Icon className="h-10 w-10 text-muted-foreground" />
        </div>
      ) : null}

      <h3 className="text-2xl font-semibold mb-2" data-testid="text-empty-title">
        {title}
      </h3>
      <p className="text-muted-foreground max-w-md mb-6" data-testid="text-empty-description">
        {description}
      </p>

      {actionLabel && onAction && (
        <Button onClick={onAction} data-testid="button-empty-action">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
