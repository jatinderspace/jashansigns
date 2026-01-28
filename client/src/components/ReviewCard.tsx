import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "./StarRating";
import { Review } from "@/data/reviews";
import { Quote } from "lucide-react";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const formattedDate = new Date(review.date).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short"
  });

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">
              {review.name.charAt(0)}
            </div>
            <div>
              <p className="font-medium text-sm">{review.name}</p>
              {review.location && (
                <p className="text-xs text-muted-foreground">{review.location}</p>
              )}
            </div>
          </div>
          <Quote className="h-5 w-5 text-muted-foreground/30" />
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <div className="flex items-center gap-3 mb-3">
          <StarRating rating={review.rating} size="sm" />
          <span className="text-xs text-muted-foreground">{formattedDate}</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">
          "{review.text}"
        </p>
        <div className="mt-4 pt-3 border-t">
          <Badge variant="secondary" className="text-xs">
            {review.service}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
