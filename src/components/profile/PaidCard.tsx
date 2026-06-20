import { Download } from 'lucide-react';
import type { PaidCardData } from '@/data/profile';

interface PaidCardProps {
  card: PaidCardData;
  onDownload: () => void;
}

export default function PaidCard({ card, onDownload }: PaidCardProps) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        {card.video ? (
          <video
            src={card.video}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <img
            src={card.image}
            alt={card.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        )}
        <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-sm font-bold text-black shadow-lg">
          {card.price}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold leading-snug">{card.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{card.description}</p>
        <button
          type="button"
          onClick={onDownload}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-fg px-4 py-2.5 text-sm font-semibold text-bg transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
        >
          <Download className="h-4 w-4" />
          {card.cta}
        </button>
      </div>
    </div>
  );
}
