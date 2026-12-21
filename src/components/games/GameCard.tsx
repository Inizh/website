import Link from "next/link";
import Image from "next/image";
import type { Game } from "@/types";
import { gamesData } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  const statusLabel = game.status.replace("-", " ");
  return (
    <Link
      href={`/games/${game.slug}`}
      className="block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
    >
      <Card className="h-full overflow-hidden">
        <div className="relative aspect-[3/4] overflow-hidden bg-canvas-soft">
          <Image
            src={game.cover.src}
            alt={game.cover.alt}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 560px"
          />
        </div>
        <CardContent>
          <div className="mb-3 flex items-center justify-between gap-3">
            <Badge>{statusLabel}</Badge>
            <div className="flex gap-2">
              {game.platforms.map((platformId) => {
                const platform = gamesData.platforms.find((p) => p.id === platformId);
                return platform ? (
                  <span key={platformId} title={platform.label} className="text-body">
                    <Icon name={platform.icon} className="h-4 w-4" />
                  </span>
                ) : null;
              })}
            </div>
          </div>
          <h3 className="type-title-md text-ink">{game.title}</h3>
          <p className="type-body-sm mt-2 text-body">{game.summary}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
