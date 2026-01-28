import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ReviewCard } from "@/components/ReviewCard";
import { StarRating } from "@/components/StarRating";
import { reviews, getAverageRating, getRatingDistribution } from "@/data/reviews";
import { businessInfo } from "@/data/contact";
import { ExternalLink, Star } from "lucide-react";

export default function Reviews() {
  const averageRating = getAverageRating();
  const distribution = getRatingDistribution();
  const totalReviews = reviews.length;

  return (
    <div>
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Customer Reviews
            </h1>
            <p className="text-lg text-muted-foreground">
              See what our customers have to say about their experience with JASHAN SIGNS.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <div className="text-5xl font-bold text-primary mb-2">{averageRating}</div>
                    <StarRating rating={averageRating} size="lg" />
                    <p className="text-muted-foreground text-sm mt-2">
                      Based on {totalReviews} reviews
                    </p>
                  </div>

                  <div className="space-y-3">
                    {[5, 4, 3, 2, 1].map((rating) => {
                      const count = distribution[rating];
                      const percentage = (count / totalReviews) * 100;
                      return (
                        <div key={rating} className="flex items-center gap-3">
                          <div className="flex items-center gap-1 w-12 text-sm">
                            <span>{rating}</span>
                            <Star className="h-3 w-3 fill-primary text-primary" />
                          </div>
                          <Progress value={percentage} className="flex-1 h-2" />
                          <span className="text-sm text-muted-foreground w-8">{count}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 pt-6 border-t">
                    <a 
                      href={businessInfo.googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="w-full" data-testid="button-leave-review">
                        Leave a Review
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
