import { Star } from "lucide-react";

interface ReviewCardProps {
  name: string;
  rating: number;
  text: string;
  date: string;
}

export function ReviewCard({ name, rating, text, date }: ReviewCardProps) {
  return (
    <div className="bg-background border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-1 mb-3 text-secondary">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-4 h-4 ${i < rating ? "fill-current" : "text-muted stroke-muted-foreground"}`} 
          />
        ))}
      </div>
      <p className="text-muted-foreground text-sm mb-4 line-clamp-3 italic">"{text}"</p>
      <div className="flex justify-between items-end border-t border-border/50 pt-4 mt-auto">
        <div>
          <h4 className="font-bold text-foreground text-sm">{name}</h4>
          <span className="text-xs text-muted-foreground">Verified Customer</span>
        </div>
        <span className="text-xs text-muted-foreground">{date}</span>
      </div>
    </div>
  );
}
